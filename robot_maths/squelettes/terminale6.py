"""Module T6 : le bras oscillant, theta(t) = (pi/4) cos(2t).

Vérifie avec :  python -m robot_maths verifier T6
"""
import math


def angle_bras(t):
    """theta(t) = (pi/4) cos(2t), en radians."""
    raise NotImplementedError


def vitesse_angulaire(t):
    """theta'(t), avec la formule de la dérivée trouvée à la main."""
    raise NotImplementedError


def instant_max(pas):
    """Premier t = 0, pas, 2*pas, ... dans [0 ; pi/2] où |vitesse_angulaire(t)| est la plus grande."""
    raise NotImplementedError


if __name__ == "__main__":
    # Tracer angle_bras et vitesse_angulaire sur [0 ; 2pi] avec matplotlib.
    pass
