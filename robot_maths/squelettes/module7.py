"""Module 7 : zone de détection et mur.

Vérifie avec :  python -m robot_maths verifier 7
"""
import math


def dans_zone(P, centre, rayon):
    """True si P est dans le disque (bord compris), False sinon."""
    raise NotImplementedError


def distance_point_droite(P, a, b, c):
    """Distance de P à la droite ax + by + c = 0 : |ax + by + c| / √(a² + b²)."""
    raise NotImplementedError


def projete(P, a, b, c):
    """Projeté orthogonal H de P sur la droite ax + by + c = 0 (H = P + t·n)."""
    raise NotImplementedError


def instant_detection(depart, direction, rayon, mur, pas):
    """Le robot part de depart et avance de direction × t (t = 0, pas, 2*pas, ...).

    mur = (a, b, c). Renvoie le premier t où la distance au mur est <= rayon.
    """
    raise NotImplementedError


if __name__ == "__main__":
    # Afficher : « mur détecté à t = ... s ».
    pass
