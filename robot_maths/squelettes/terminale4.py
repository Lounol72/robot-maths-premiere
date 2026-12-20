"""Module T4 : accélération, dérivées approchées.

Vérifie avec :  python -m robot_maths verifier T4
"""


def derivee_num(f, x, h):
    """Approximation de f'(x) : (f(x + h) - f(x - h)) / (2h)."""
    raise NotImplementedError


def derivee_seconde_num(f, x, h):
    """Approximation de f''(x) : (f(x + h) - 2f(x) + f(x - h)) / h**2."""
    raise NotImplementedError


def inflexion(f, a, b, pas):
    """Premier x = a, a + pas, ... (avant b) où f'' change de signe entre x et x + pas.
    Utilise derivee_seconde_num avec h = 0.001. Renvoie None s'il n'y en a pas."""
    raise NotImplementedError


if __name__ == "__main__":
    position = lambda t: -t**3 + 6 * t**2
    # La vitesse maximale est au point d'inflexion de la position : compare avec le calcul à la main (t = 2).
    pass
