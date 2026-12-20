"""Module 9 : durée de trajet aléatoire.

Vérifie avec :  python -m robot_maths verifier 9
"""
import random


def esperance(valeurs, probas):
    raise NotImplementedError


def variance(valeurs, probas):
    """Avec la formule de König-Huygens."""
    raise NotImplementedError


def ecart_type(valeurs, probas):
    raise NotImplementedError


def simuler_trajets(n):
    """Liste de n durées de détour tirées avec random.choices([0, 2, 5], [0.6, 0.3, 0.1])."""
    raise NotImplementedError


if __name__ == "__main__":
    # Moyenne et écart type observés pour 100, 1 000 puis 10 000 trajets.
    pass
