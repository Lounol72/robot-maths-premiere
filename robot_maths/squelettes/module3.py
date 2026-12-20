"""Module 3 : vitesse et optimisation.

Vérifie avec :  python -m robot_maths verifier 3
"""


def position(t):
    """x(t) = t³ − 6t² + 9t."""
    raise NotImplementedError


def vitesse(t):
    """x'(t), la dérivée calculée à la main."""
    raise NotImplementedError


def taux(f, a, h):
    """Taux d'accroissement (f(a + h) − f(a)) / h."""
    raise NotImplementedError


def energie(v):
    """E(v) = 20/v + 5v."""
    raise NotImplementedError


def minimum_balayage(f, debut, fin, pas):
    """Parcourt x = debut, debut + pas, ... jusqu'à fin et renvoie (x, f(x)) pour le plus petit f(x)."""
    raise NotImplementedError


if __name__ == "__main__":
    # 1. Comparer taux(position, 2, 0.001) et vitesse(2).
    # 2. Tracer x(t) sur [0 ; 4] et sa tangente en t = 2 : y = vitesse(2) * (t - 2) + position(2).
    pass
