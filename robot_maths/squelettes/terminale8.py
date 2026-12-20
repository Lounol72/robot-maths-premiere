"""Module T8 : distance parcourue, intégrales approchées.

Vérifie avec :  python -m robot_maths verifier T8
"""
import math


def rectangles(f, a, b, n):
    """Somme des n rectangles à gauche : h * (f(a) + f(a + h) + ... + f(a + (n-1)h)), h = (b - a)/n."""
    raise NotImplementedError


def trapezes(f, a, b, n):
    """Méthode des trapèzes avec n trapèzes."""
    raise NotImplementedError


def valeur_moyenne(f, a, b, n):
    """Valeur moyenne de f sur [a ; b], avec trapezes."""
    raise NotImplementedError


if __name__ == "__main__":
    v = lambda t: 2 * t + 1
    # Distance entre 0 et 3 s : comparer rectangles et trapezes à 12 pour n = 10, 100, 1000.
    pass
