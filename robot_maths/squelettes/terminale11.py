"""Module T11 : une flotte de robots, sommes et concentration.

Vérifie avec :  python -m robot_maths verifier T11
"""


def esperance(valeurs, probas):
    """Somme des x_i p_i."""
    raise NotImplementedError


def variance(valeurs, probas):
    """E(X²) - E(X)²."""
    raise NotImplementedError


def borne_bt(variance, delta):
    """Majorant de Bienaymé-Tchebychev : variance / delta²."""
    raise NotImplementedError


def n_minimal(variance, delta, risque):
    """Plus petit n tel que variance / (n delta²) <= risque.
    Attention aux arrondis de l'ordinateur : compare avec une petite marge, <= risque + 1e-12."""
    raise NotImplementedError


if __name__ == "__main__":
    # Simuler 1000 moyennes de n trajets (random) et compter celles qui s'écartent de plus de delta.
    pass
