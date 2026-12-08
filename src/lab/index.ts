/**
 * Point d'entrée de MHÉVORA LAB : importer ce module enregistre toutes les simulations.
 * Pour ajouter une simulation : créer src/lab/simulations/<nom>/ (même structure que titration)
 * puis l'importer ci-dessous.
 */
import './simulations/titration';

export * from './core/registry';
export * from './core/types';
export * from './core/evaluation';
