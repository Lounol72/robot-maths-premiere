"""Module 6 : direction vers une cible.

Vérifie avec :  python -m robot_maths verifier 6
"""
import math


def vecteur(A, B):
    """Coordonnées du vecteur AB."""
    raise NotImplementedError


def produit_scalaire(u, v):
    """u · v avec les coordonnées."""
    raise NotImplementedError


def norme(u):
    """‖u‖."""
    raise NotImplementedError


def angle(u, v):
    """Angle entre u et v, en degrés (math.acos puis math.degrees)."""
    raise NotImplementedError


def al_kashi(b, c, angle_degres):
    """Longueur du troisième côté quand on connaît deux côtés b, c et l'angle entre eux."""
    raise NotImplementedError


if __name__ == "__main__":
    # Le robot en A(1 ; 2), cap (1 ; 0), cible B(5 ; 5) : de combien doit-il tourner ?
    # Vérifier al_kashi sur un triangle donné par ses coordonnées, contre la distance directe.
    pass
