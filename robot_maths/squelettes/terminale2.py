"""Module T2 : vitesse de croisière, v(t) = 3t/(t + 1).

Vérifie avec :  python -m robot_maths verifier T2
"""


def vitesse(t):
    """v(t) = 3t/(t + 1)."""
    raise NotImplementedError


def premier_t(ecart):
    """Premier entier t >= 0 tel que 3 - vitesse(t) < ecart."""
    raise NotImplementedError


if __name__ == "__main__":
    # Afficher vitesse(t) pour t = 10, 100, 1000 : vers quoi cela tend-il ?
    pass
