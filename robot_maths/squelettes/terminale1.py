"""Module T1 : la batterie solaire, u_{n+1} = 0,8 u_n + 18 avec u_0 = 20.

Vérifie avec :  python -m robot_maths verifier T1
"""


def terme(n):
    """u_n calculé par une boucle for, en partant de u_0 = 20."""
    raise NotImplementedError


def formule(n):
    """u_n avec la forme explicite 90 - 70 * 0.8**n."""
    raise NotImplementedError


def seuil(s):
    """Premier rang n tel que u_n >= s, avec une boucle while."""
    raise NotImplementedError


if __name__ == "__main__":
    # Afficher terme(n) et formule(n) pour n de 0 à 15 : les deux colonnes doivent être égales.
    # Bonus : tracer les termes avec matplotlib, et la droite y = 90.
    pass
