"""Module T3 : le bras cherche sa position, par dichotomie.

Vérifie avec :  python -m robot_maths verifier T3
"""


def dichotomie(f, a, b, precision):
    """f continue, f(a) et f(b) de signes contraires.
    Renvoie (a, b) : un intervalle de largeur <= precision qui contient une solution de f(x) = 0."""
    raise NotImplementedError


def nombre_etapes(a, b, precision):
    """Nombre d'étapes de dichotomie pour passer de [a ; b] à une largeur <= precision."""
    raise NotImplementedError


if __name__ == "__main__":
    # Encadrer la solution de x**3 + x - 3 = 0 dans [1 ; 2] à 0,001 près.
    pass
