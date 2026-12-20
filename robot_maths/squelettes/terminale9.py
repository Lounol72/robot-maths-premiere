"""Module T9 : la trajectoire du drone, dans l'espace.

Vérifie avec :  python -m robot_maths verifier T9
"""
import math


def vecteur(A, B):
    """Coordonnées (x, y, z) du vecteur AB."""
    raise NotImplementedError


def produit_scalaire(u, v):
    """xx' + yy' + zz'."""
    raise NotImplementedError


def norme(u):
    """Racine de x² + y² + z²."""
    raise NotImplementedError


def intersection(A, u, plan):
    """Point d'intersection de la droite (A, u) avec le plan ax + by + cz + d = 0, plan = (a, b, c, d).
    Renvoie None si la droite est parallèle au plan."""
    raise NotImplementedError


def distance_point_plan(M, plan):
    """Distance de M au plan : |ax + by + cz + d| / norme du vecteur normal."""
    raise NotImplementedError


if __name__ == "__main__":
    # Le drone part de A(1, 2, 3) dans la direction (1, 1, -1) : où touche-t-il le sol z = 0 ?
    pass
