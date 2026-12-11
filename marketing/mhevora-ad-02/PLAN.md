# MHÉVORA — publicité n°2 (« Just wake up »)

Format : 30 s, vertical 1080 × 1920, 30 i/s. Pas de voix off (choix du propriétaire) : textes animés façon motion design, musique et effets.

## Scénario

| Temps | Image | Texte à l'écran |
|---|---|---|
| 0–9,4 s | Une élève (personnage **dessiné et fictif**) révise le soir dans sa chambre : horloge, note « BAC », fenêtre de nuit avec palmier. Son téléphone vibre (notifications dessinées, aucune marque), elle bloque sur un exercice de suites, l'horloge s'emballe, elle se prend la tête. | « Elle veut vraiment avancer. » · « Mais tout la distrait. » · « Elle bloque. Personne pour l'aider. » · « Des heures de travail… rien de compris. » |
| 9,4–13,9 s | La chambre floue et assombrie, textes qui claquent. | « TU EN AS MARRE… de procrastiner ? / de perdre ton temps ? / d'étudier sans rien comprendre ? » |
| 13,9–15,1 s | La caméra plonge vers le téléphone posé sur le bureau, qui s'allume (éclair du « réveil »). | « Et si ton téléphone t'aidait à avancer ? » |
| 15,1–25,4 s | Écrans **réels** de l'application : ouverture (logo, JUST WAKE UP), accueil et 10 matières, questionnaire de chimie (réponse touchée, explication), MHÉVORA LAB (dosage et bilan). | « Tes 10 matières, dans ta poche. » · « Tu t'entraînes, et tu comprends pourquoi. » · « La chimie, tu la manipules. » |
| 25,4–30 s | Logo animé, MHÉVORA, JUST WAKE UP. | « Notre mission, en 3 mots : Comprendre. Maîtriser. Progresser. » · « Terminale C · Cameroun » |

## Règles respectées

- Aucune fonctionnalité inventée : questionnaire avec explication et LAB sont réels (captures de l'application web).
- Aucune donnée d'un vrai élève : personnage dessiné ; profil de démonstration fictif « Aïcha ».
- Aucun fichier de l'application modifié. Musique et effets générés par calcul (`audio/compose.py`), aucune œuvre protégée, aucun service payant.
- Compte TikTok de référence : non consulté (site bloqué depuis l'environnement de travail).

## Refaire la vidéo

1. Captures : celles de la pub 1 (`../mhevora-ad-01/capture/`) + `capture/quiz.cjs` (questionnaire).
2. Images : `node scenes/render.cjs <captures pub 1> <captures pub 2> <sortie> 0 900`
3. Son : `python3 audio/compose.py <dossier>`
4. Assemblage ffmpeg : même commande que la pub 1 (voir `../mhevora-ad-01/scenes/LISEZ-MOI.txt`), avec `-t 30`.
