"""Module T5 : autonomie de la batterie, avec le logarithme.

Vérifie avec :  python -m robot_maths verifier T5
"""
import math


def rang_seuil_boucle(q, s):
    """Premier n tel que q**n < s (0 < q < 1, 0 < s < 1), avec une boucle while."""
    raise NotImplementedError


def rang_seuil_ln(q, s):
    """Le même n, sans boucle : n > ln(s)/ln(q), avec math.log et math.floor."""
    raise NotImplementedError


def demi_vie(k):
    """Temps t tel que e^(-k t) = 1/2."""
    raise NotImplementedError


if __name__ == "__main__":
    # Comparer rang_seuil_boucle et rang_seuil_ln pour plusieurs valeurs de q et s.
    pass
