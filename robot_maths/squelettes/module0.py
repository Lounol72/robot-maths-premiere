"""Module 0 : du capteur à la distance.

Fais d'abord les exercices à la main, puis écris chaque fonction.
Vérifie avec :  python -m robot_maths verifier 0
"""


def can_vers_volts(n):
    """Nombre lu sur le capteur (entier de 0 à 1023) -> tension en volts. Formule : V = 5n/1023."""
    raise NotImplementedError


def volts_vers_distance(v):
    """Tension en volts -> distance en cm (la fonction affine trouvée à l'exercice 1)."""
    raise NotImplementedError


def moyenne(liste):
    """Moyenne d'une liste de nombres, avec une boucle for (sans sum)."""
    raise NotImplementedError


def minimum(liste):
    """Plus petite valeur de la liste, avec une boucle (sans min)."""
    raise NotImplementedError


def maximum(liste):
    """Plus grande valeur de la liste, avec une boucle (sans max)."""
    raise NotImplementedError


if __name__ == "__main__":
    # 1. Une liste de 10 mesures bruitées (tu peux utiliser random.randint(500, 520)),
    #    puis afficher leur moyenne, leur minimum et leur maximum.
    # 2. Le graphique de d en fonction de n avec matplotlib :
    #    import matplotlib.pyplot as plt
    #    plt.plot(liste_des_n, liste_des_d) ; plt.show()
    pass
