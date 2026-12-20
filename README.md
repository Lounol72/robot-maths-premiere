# Robot maths de première

Révisions du programme de spécialité de première, avec un robot simulé pour fil rouge
(voir « Projet Robot : rattraper les maths de première »). Deux outils, une seule banque d'exercices :

- **la page web** : exercices à la main avec vérification de la réponse, correction, exercices ratés
  qui reviennent 3 jours plus tard, cahier d'erreurs, sujet chronométré, suivi ;
- **le module Python** : les mêmes exercices dans le terminal, et surtout la vérification des
  fonctions du robot que l'élève code (séance 3 de chaque module).

## Par où commencer

La page web suffit pour presque tout : exercices, corrections, et même le code Python de la
séance 3, qui tourne dans la page. Python installé sur l'ordinateur ne sert vraiment
qu'au module 10, pour animer le robot avec turtle ou pygame.

## Installer Python et ce dépôt (une seule fois)

1. Installer Python 3 depuis https://www.python.org/downloads/ (version 3.10 ou plus).
   Sous Windows, cocher « Add python.exe to PATH » dans l'installateur.
2. Installer Git depuis https://git-scm.com/downloads, ou télécharger ce dépôt en zip
   (bouton vert « Code », puis « Download ZIP ») et le dézipper.
3. Ouvrir un terminal (Windows : « Invite de commandes » ; Mac : « Terminal ») et taper :

```
git clone https://github.com/Lounol72/robot-maths-premiere.git
cd robot-maths-premiere
python -m robot_maths reviser 0
```

Sous Mac ou Linux, si `python` n'existe pas, taper `python3` à la place.
Pour les graphiques : `python -m pip install matplotlib`.

Pour récupérer une nouvelle version des exercices : `git pull` dans ce dossier.

Pour reprendre dans le terminal le travail fait sur la page : onglet Sauvegarde, copier le
code, puis `python -m robot_maths importer RM1:...` et `python -m robot_maths fichiers`
(écrit ici les fichiers module0.py… tapés dans la page, sans rien écraser).

## Commandes

```
python -m robot_maths reviser 0            exercices du module 0 pas encore réussis
python -m robot_maths reviser 2 --seance 1 seulement les exercices d'application
python -m robot_maths reviser              les exercices à refaire aujourd'hui
python -m robot_maths fiche 3              fiche de formules, code à écrire, critère de réussite
python -m robot_maths erreurs              cahier d'erreurs
python -m robot_maths suivi                avancement de chaque module
python -m robot_maths valider 1            marquer le module 1 validé
python -m robot_maths sujet 1              sujet 0 n° 1 de l'épreuve anticipée (2 h, sans calculatrice)

python -m robot_maths nouveau 4            crée module4.py avec les fonctions à écrire
python -m robot_maths verifier 4           vérifie module4.py contre le calcul à la main
python -m robot_maths verifier 10 robot.py le robot complet : toutes les vérifications

python -m robot_maths code                 code de sauvegarde à coller dans la page web
python -m robot_maths fichiers             écrire ici le code tapé dans la page web
python -m robot_maths importer RM1:...     reprendre la progression de la page web
```

Réponses : un nombre, à la virgule ou au point, ou une expression : `3,61`, `√13`, `sqrt(13)`,
`5pi/6`, `-2,25`, `1-0,92^4`. Une réponse arrondie ou tronquée au centième est acceptée.
Dans le terminal : `?` indice, `!` je sèche, `q` quitter.

La progression est dans `~/.robot_maths/progression.json` (autre emplacement :
variable `ROBOT_MATHS_PROGRESSION`).

## Pour l'auteur

- `robot_maths/banque.py` : tous les exercices, valeurs calculées par Python.
  Après une modification : `python -m robot_maths.exporter` (réécrit `web/banque.js`).
- Les solutions de référence restent hors du dépôt (`prof/`, ignoré par git) : sans elles,
  le test qui les vérifie est sauté.
- Tests : `python -m unittest discover -s tests`.
