"""Module 10 : le robot complet.

Copie ici tes fichiers module0.py à module9.py (même dossier), puis :
    python -m robot_maths verifier 10 robot.py
"""
from module0 import *  # noqa: F401,F403
from module1 import *  # noqa: F401,F403
from module2 import *  # noqa: F401,F403
from module3 import *  # noqa: F401,F403
from module4 import *  # noqa: F401,F403
from module5 import *  # noqa: F401,F403
from module6 import *  # noqa: F401,F403
from module7 import *  # noqa: F401,F403
from module8 import *  # noqa: F401,F403
from module9 import *  # noqa: F401,F403


def simulation():
    """Anime le robot sur une carte 2D (turtle ou pygame) :
    - il lit son capteur (module 0) et gère sa batterie (module 1) ;
    - il règle sa vitesse maximale (modules 2 et 3) ;
    - il se tourne vers une cible et avance (modules 5 et 6) ;
    - il détecte les murs (module 7) avec un capteur imparfait (modules 8 et 9).
    """
    raise NotImplementedError


if __name__ == "__main__":
    simulation()
