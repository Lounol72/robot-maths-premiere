# Robot maths de terminale

Révisions du programme de spécialité mathématiques de terminale générale, avec un robot simulé
pour fil rouge : onze modules, de T1 (récurrence) à T11 (concentration), et le sujet du bac 2026.
Deux outils, une seule banque d'exercices :

- **la page web** : exercices à la main avec vérification de la réponse, correction, exercices ratés
  qui reviennent 3 jours plus tard, cahier d'erreurs, sujet chronométré, suivi ;
- **le module Python** : les mêmes exercices dans le terminal, et surtout la vérification des
  fonctions du robot que l'élève code (séance 3 de chaque module).

## Par où commencer

La page web suffit pour tout : exercices, corrections, et même le code Python de la
séance 3, qui tourne dans la page. Installer Python sur l'ordinateur est facultatif.

## Installer Python et ce dépôt (une seule fois)

1. Installer Python 3 depuis https://www.python.org/downloads/ (version 3.10 ou plus).
   Sous Windows, cocher « Add python.exe to PATH » dans l'installateur.
2. Installer Git depuis https://git-scm.com/downloads, ou télécharger ce dépôt en zip
   (bouton vert « Code », puis « Download ZIP ») et le dézipper.
3. Ouvrir un terminal (Windows : « Invite de commandes » ; Mac : « Terminal ») et taper :

```
git clone https://github.com/Lounol72/robot-maths-premiere.git
cd robot-maths-premiere
python -m robot_maths reviser T1
```

Sous Mac ou Linux, si `python` n'existe pas, taper `python3` à la place.
Pour les graphiques : `python -m pip install matplotlib`.

Pour récupérer une nouvelle version des exercices : `git pull` dans ce dossier.

Pour reprendre dans le terminal le travail fait sur la page : onglet Sauvegarde, copier le
code, puis `python -m robot_maths importer RM1:...` et `python -m robot_maths fichiers`
(écrit ici les fichiers terminale1.py… tapés dans la page, sans rien écraser).

## Commandes

```
python -m robot_maths reviser T1             exercices du module T1 pas encore réussis
python -m robot_maths reviser T2 --seance 1  seulement les exercices d'application
python -m robot_maths reviser                les exercices à refaire aujourd'hui
python -m robot_maths fiche T5               fiche de formules, code à écrire, critère de réussite
python -m robot_maths erreurs                cahier d'erreurs
python -m robot_maths suivi                  avancement de chaque module
python -m robot_maths valider T1             marquer le module T1 validé
python -m robot_maths sujet                  liste des sujets officiels
python -m robot_maths sujet 1                le bac 2026 (4 h, calculatrice autorisée)

python -m robot_maths nouveau T7             crée terminale7.py avec les fonctions à écrire
python -m robot_maths verifier T7            vérifie terminale7.py contre le calcul à la main

python -m robot_maths code                 code de sauvegarde à coller dans la page web
python -m robot_maths fichiers             écrire ici le code tapé dans la page web
python -m robot_maths importer RM1:...     reprendre la progression de la page web
```

Réponses : un nombre, à la virgule ou au point, ou une expression : `3,61`, `√13`, `sqrt(13)`,
`5pi/6`, `ln5`, `-2,25`, `1-0,92^4`. Une réponse arrondie ou tronquée au centième est acceptée.
Dans le terminal : `?` indice, `!` je sèche, `q` quitter.

La progression est dans `~/.robot_maths/progression.json` (autre emplacement :
variable `ROBOT_MATHS_PROGRESSION`).

## Pour l'auteur

- `robot_maths/terminale.py` : les modules T1 à T11 ; `robot_maths/annales.py` : les sujets du bac ;
  `robot_maths/banque.py` : outils communs et règles. Valeurs calculées par Python.
  Après une modification : `python -m robot_maths.exporter` (réécrit `web/banque.js`).
- Les solutions de référence restent hors du dépôt (`prof/`, ignoré par git) : sans elles,
  le test qui les vérifie est sauté.
- Tests : `python -m unittest discover -s tests`.
