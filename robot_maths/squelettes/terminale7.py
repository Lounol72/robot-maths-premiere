"""Module T7 : refroidissement du moteur, theta' = -0,1(theta - 20), theta(0) = 80.

Vérifie avec :  python -m robot_maths verifier T7
"""
import math


def theta_exacte(t):
    """La solution trouvée à la main : 20 + 60 e^(-0,1 t)."""
    raise NotImplementedError


def euler(f, y0, t_fin, pas):
    """Méthode d'Euler pour y' = f(t, y), y(0) = y0 : y(t + pas) = y(t) + pas * f(t, y(t)).
    Renvoie la valeur approchée de y(t_fin). Fais round(t_fin / pas) étapes."""
    raise NotImplementedError


def instant_seuil(s, pas):
    """Premier t = 0, pas, 2*pas, ... tel que theta_exacte(t) <= s.
    Conseil : calcule t = k * pas plutôt que d'ajouter pas à chaque tour."""
    raise NotImplementedError


if __name__ == "__main__":
    f = lambda t, y: -0.1 * (y - 20)
    # Comparer euler(f, 80, 10, pas) à theta_exacte(10) pour pas = 1, 0.1, 0.01.
    pass
