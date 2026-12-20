"""Module 8 : fiabilité des capteurs.

Vérifie avec :  python -m robot_maths verifier 8
"""
import random


def proba_au_moins_une(p, k):
    """Probabilité d'au moins un succès en k épreuves indépendantes de probabilité p."""
    raise NotImplementedError


def frequence_vrai_obstacle(n):
    """Simule n situations : obstacle avec probabilité 0,1 ; détection 0,95 s'il y en a un,
    fausse alarme 0,08 sinon. Renvoie la fréquence des obstacles parmi les situations
    où le capteur a déclenché.
    """
    raise NotImplementedError


if __name__ == "__main__":
    # Comparer frequence_vrai_obstacle(100000) au calcul à la main.
    # Simuler 4 mesures successives sans obstacle, beaucoup de fois, et compter
    # la fréquence d'« au moins une fausse alarme ».
    pass
