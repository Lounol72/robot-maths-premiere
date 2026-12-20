"""Module 4 : charge d'un condensateur.

Vérifie avec :  python -m robot_maths verifier 4
"""
import math


def tension(t):
    """u(t) = 5(1 − e^(−t)), avec math.exp."""
    raise NotImplementedError


def premier_instant(seuil, pas):
    """Premier t = 0, pas, 2*pas, ... tel que tension(t) > seuil.

    Conseil : calcule t = k * pas plutôt que d'ajouter pas à chaque tour (erreurs d'arrondi).
    """
    raise NotImplementedError


if __name__ == "__main__":
    # Tracer u(t) pour t de 0 à 5 s, avec la droite horizontale u = 5.
    pass
