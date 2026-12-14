import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { storageKey } from '@/config/appEnv';
import type { Student } from '@/types/education';
import { API_URL } from './libraryService';

/**
 * Identité et informations scolaires : en lecture seule pour l'élève.
 * Une erreur se corrige par une DEMANDE adressée à l'administration MHÉVORA, qui vérifie puis modifie le compte.
 */
export const CORRECTABLE_FIELDS = {
  lastName: 'Nom',
  firstName: 'Prénom',
  classLevel: 'Classe',
  series: 'Série',
  school: 'Établissement',
  educationSystem: 'Système éducatif',
} as const;
export type CorrectableField = keyof typeof CORRECTABLE_FIELDS;

export interface CorrectionRequest {
  id: string;
  studentId: string;
  field: CorrectableField;
  currentValue: string;
  requestedValue: string;
  reason: string;
  createdAt: number;
  /** sent : reçue par le serveur ; pending_upload : enregistrée sur le téléphone, envoi à refaire. */
  delivery: 'sent' | 'pending_upload';
  status: 'pending' | 'accepted' | 'rejected';
}

export interface CorrectionInput {
  field: CorrectableField;
  requestedValue: string;
  reason: string;
}

export function validateCorrection(input: CorrectionInput, student: Student): string[] {
  const errors: string[] = [];
  if (!(input.field in CORRECTABLE_FIELDS)) errors.push('Choisis l’information à corriger.');
  const value = input.requestedValue.trim();
  if (value.length < 1) errors.push('Indique la valeur correcte.');
  if (value.length > 120) errors.push('La valeur est trop longue (120 caractères au plus).');
  if (value && String(student[input.field] ?? '').trim().toLowerCase() === value.toLowerCase()) errors.push('La valeur demandée est identique à la valeur actuelle.');
  if (input.reason.trim().length < 10) errors.push('Explique en une phrase pourquoi (10 caractères au moins).');
  if (input.reason.length > 500) errors.push('L’explication est trop longue (500 caractères au plus).');
  return errors;
}

const KEY = storageKey('mhevora.corrections.v1');
let requests: CorrectionRequest[] = [];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const persist = () => AsyncStorage.setItem(KEY, JSON.stringify(requests)).catch(() => {});

let loaded = false;
export function loadCorrections() {
  if (loaded) return;
  loaded = true;
  AsyncStorage.getItem(KEY)
    .then((s) => {
      if (s) {
        requests = JSON.parse(s) as CorrectionRequest[];
        emit();
      }
    })
    .catch(() => {});
}

async function upload(r: CorrectionRequest): Promise<boolean> {
  if (!API_URL) return false;
  try {
    const res = await fetch(`${API_URL}/api/corrections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId: r.id, studentId: r.studentId, field: r.field, currentValue: r.currentValue, requestedValue: r.requestedValue, reason: r.reason }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitCorrection(input: CorrectionInput, student: Student): Promise<CorrectionRequest> {
  const errors = validateCorrection(input, student);
  if (errors.length) throw new Error(errors[0]);
  const r: CorrectionRequest = {
    id: `cr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    studentId: student.id,
    field: input.field,
    currentValue: String(student[input.field] ?? ''),
    requestedValue: input.requestedValue.trim(),
    reason: input.reason.trim(),
    createdAt: Date.now(),
    delivery: 'pending_upload',
    status: 'pending',
  };
  r.delivery = (await upload(r)) ? 'sent' : 'pending_upload';
  requests = [r, ...requests];
  emit();
  persist();
  return r;
}

/** Renvoie les demandes restées sur le téléphone (absence de connexion lors de l'envoi). */
export async function retryPendingUploads() {
  let changed = false;
  for (const r of requests) {
    if (r.delivery === 'pending_upload' && (await upload(r))) {
      r.delivery = 'sent';
      changed = true;
    }
  }
  if (changed) {
    requests = [...requests];
    emit();
    persist();
  }
}

const getRequests = () => requests;
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
export function useCorrectionRequests() {
  return useSyncExternalStore(subscribe, getRequests, getRequests);
}
