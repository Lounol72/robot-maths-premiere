"""Module T10 : codes et capteurs, dénombrement et loi binomiale.

Vérifie avec :  python -m robot_maths verifier T10
"""


def factorielle(n):
    """n! avec une boucle."""
    raise NotImplementedError


def combinaisons(n, k):
    """C(n, k) = n! / (k! (n - k)!)."""
    raise NotImplementedError


def proba_binomiale(n, p, k):
    """P(X = k) pour X de loi B(n ; p)."""
    raise NotImplementedError


def plus_petit_n(p, seuil):
    """Plus petit n tel que 1 - (1 - p)**n >= seuil."""
    raise NotImplementedError


if __name__ == "__main__":
    # Afficher la loi de B(10 ; 0,9) : P(X = k) pour k de 0 à 10. La somme doit valoir 1.
    pass
