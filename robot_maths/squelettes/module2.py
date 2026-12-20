"""Module 2 : freinage et trajectoire.

Vérifie avec :  python -m robot_maths verifier 2
"""
import math


def racines(a, b, c):
    """Liste des racines de ax² + bx + c (a non nul), triées dans l'ordre croissant.

    Trois cas : Δ < 0 -> [], Δ = 0 -> [x0], Δ > 0 -> [x1, x2].
    """
    raise NotImplementedError


def distance_arret(v):
    """d(v) = 0,1v + 0,5v²."""
    return 0.1 * v + 0.5 * v ** 2


def vitesse_max_balayage(obstacle, pas):
    """Plus grande vitesse v = 0, pas, 2*pas, ... telle que distance_arret(v) <= obstacle.

    À comparer avec la vitesse trouvée à la main.
    """
    raise NotImplementedError


def hauteur(t):
    """Hauteur de la balle : h(t) = −5t² + 6t + 1."""
    raise NotImplementedError


def sommet(a, b, c):
    """Coordonnées (α, β) du sommet de la parabole y = ax² + bx + c."""
    raise NotImplementedError


if __name__ == "__main__":
    # Courbe de h(t) pour t entre 0 et le retour au sol, avec le sommet marqué :
    # plt.plot(ts, hs) ; plt.plot(alpha, beta, "o") ; plt.show()
    pass
