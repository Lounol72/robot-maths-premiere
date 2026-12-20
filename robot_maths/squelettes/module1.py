"""Module 1 : la batterie du robot.

Vérifie avec :  python -m robot_maths verifier 1
"""


def modele_a(n):
    """Charge (en %) au cycle n dans le modèle A : perte de 1,5 point par cycle."""
    raise NotImplementedError


def modele_b(n):
    """Charge (en %) au cycle n dans le modèle B : perte de 2 % de la charge par cycle."""
    raise NotImplementedError


def termes(modele, n):
    """Liste des n premiers termes [modele(0), ..., modele(n - 1)], avec une boucle for."""
    raise NotImplementedError


def premier_rang_sous(seuil):
    """Premier cycle où le modèle B passe strictement sous le seuil, avec une boucle while."""
    raise NotImplementedError


def distance_totale(n):
    """2 + 4 + ... + 2n, calculée avec une boucle (pas avec la formule n(n + 1))."""
    raise NotImplementedError


if __name__ == "__main__":
    # Graphique des deux suites sur le même repère :
    # import matplotlib.pyplot as plt
    # plt.plot(termes(modele_a, 100), label="A") ; plt.plot(termes(modele_b, 100), label="B")
    # plt.legend() ; plt.show()
    pass
