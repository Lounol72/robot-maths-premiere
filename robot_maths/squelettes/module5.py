"""Module 5 : cap du robot et signal sinusoïdal.

Vérifie avec :  python -m robot_maths verifier 5
"""
import math


def deg_vers_rad(angle):
    """Angle en degrés -> angle en radians."""
    raise NotImplementedError


def avancer(position, cap, d):
    """Nouvelle position (x, y) après un déplacement de longueur d au cap donné (en radians)."""
    raise NotImplementedError


def parcours_carre():
    """Part de (0, 0) et avance de 1 aux caps 0, π/2, π, 3π/2. Renvoie la position finale."""
    raise NotImplementedError


def signal(t):
    """s(t) = 2,5 + 2,5 sin(2π × 50 × t)."""
    raise NotImplementedError


if __name__ == "__main__":
    # 1. Afficher parcours_carre() : est-ce exactement (0, 0) ? Pourquoi ?
    # 2. Tracer s(t) sur 0,06 s et lire la période sur le graphique.
    pass
