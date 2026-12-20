"""Vérifie les fonctions du robot écrites par l'élève.

Le vérificateur compare aux résultats du calcul à la main ; il ne contient aucune solution.
"""

import importlib.util
import math
import sys
from pathlib import Path


class Test:
    def __init__(self, fonction, appel, attendu, tol=1e-6, comparer=None):
        self.fonction, self.appel, self.attendu, self.tol = fonction, appel, attendu, tol
        self.comparer = comparer


def _proche(a, b, tol):
    if isinstance(b, bool) or isinstance(a, bool):
        return a is b or a == b
    if isinstance(b, (list, tuple)):
        return isinstance(a, (list, tuple)) and len(a) == len(b) and all(_proche(x, y, tol) for x, y in zip(a, b))
    try:
        return abs(float(a) - float(b)) <= tol
    except (TypeError, ValueError):
        return False


# Clé : numéro interne du module (T1 = 0, …, T11 = 10).
TESTS = {
    0: [Test("terme", "(0)", 20), Test("terme", "(1)", 34), Test("terme", "(2)", 45.2),
         Test("terme", "(10)", 90 - 70 * 0.8 ** 10), Test("formule", "(10)", 90 - 70 * 0.8 ** 10),
         Test("seuil", "(85)", 12), Test("seuil", "(20)", 0), Test("seuil", "(89)", 20)],
    1: [Test("vitesse", "(0)", 0), Test("vitesse", "(2)", 2), Test("vitesse", "(99)", 2.97),
         Test("premier_t", "(0.07)", 42), Test("premier_t", "(0.007)", 428)],
    2: [Test("dichotomie", "(lambda x: x**3 + x - 3, 1, 2, 0.001)", 1.2134116627622296,
              comparer=lambda r, a: len(r) == 2 and r[0] <= a <= r[1] and r[1] - r[0] <= 0.001),
         Test("dichotomie", "(lambda x: x*x - 2, 1, 2, 1e-6)", math.sqrt(2),
              comparer=lambda r, a: len(r) == 2 and r[0] <= a <= r[1] and r[1] - r[0] <= 1e-6),
         Test("nombre_etapes", "(1, 2, 0.001)", 10), Test("nombre_etapes", "(0, 1, 0.5)", 1)],
    3: [Test("derivee_num", "(lambda x: x**3, 2, 1e-5)", 12, tol=1e-6),
         Test("derivee_num", "(math.exp, 0, 1e-5)", 1, tol=1e-6),
         Test("derivee_seconde_num", "(lambda x: x**3, 1, 1e-3)", 6, tol=1e-4),
         Test("inflexion", "(lambda t: -t**3 + 6*t**2, 0, 5, 0.01)", 2, tol=0.011),
         Test("inflexion", "(lambda x: x * math.exp(-x), 0, 5, 0.01)", 2, tol=0.011)],
    4: [Test("rang_seuil_boucle", "(0.98, 0.2)", 80), Test("rang_seuil_ln", "(0.98, 0.2)", 80),
         Test("rang_seuil_boucle", "(0.5, 0.01)", 7), Test("rang_seuil_ln", "(0.5, 0.01)", 7),
         Test("rang_seuil_ln", "(0.95, 0.01)", 90), Test("demi_vie", "(0.05)", math.log(2) / 0.05)],
    5: [Test("angle_bras", "(0)", math.pi / 4), Test("angle_bras", "(math.pi / 2)", -math.pi / 4),
         Test("vitesse_angulaire", "(math.pi / 4)", -math.pi / 2), Test("vitesse_angulaire", "(0)", 0),
         Test("instant_max", "(0.001)", math.pi / 4, tol=0.001)],
    6: [Test("theta_exacte", "(0)", 80), Test("theta_exacte", "(10)", 20 + 60 * math.exp(-1)),
         Test("euler", "(lambda t, y: y, 1, 1, 0.0001)", math.e, tol=0.001),
         Test("euler", "(lambda t, y: -0.1 * (y - 20), 80, 10, 0.001)", 20 + 60 * math.exp(-1), tol=0.01),
         Test("euler", "(lambda t, y: 2 * t, 0, 3, 0.001)", 9, tol=0.01),
         Test("instant_seuil", "(30, 0.01)", 10 * math.log(6), tol=0.011)],
    7: [Test("rectangles", "(lambda t: 2*t + 1, 0, 3, 100000)", 12, tol=1e-3),
         Test("rectangles", "(lambda x: 1, 0, 3, 7)", 3, tol=1e-9),
         Test("trapezes", "(lambda x: x**2, 0, 3, 1000)", 9, tol=1e-4),
         Test("trapezes", "(math.exp, 0, 1, 1000)", math.e - 1, tol=1e-5),
         Test("valeur_moyenne", "(lambda t: t*t, 0, 3, 10000)", 3, tol=1e-4)],
    8: [Test("vecteur", "((1, 2, 0), (3, -1, 4))", [2, -3, 4]),
         Test("produit_scalaire", "((1, 2, -1), (3, 0, 3))", 0), Test("norme", "((2, -3, 4))", math.sqrt(29)),
         Test("intersection", "((1, 0, 3), (1, 2, -1), (1, 1, 1, -6))", [2, 2, 2]),
         Test("intersection", "((0, 0, 1), (1, 0, 0), (0, 0, 1, 0))", None, comparer=lambda r, a: r is None),
         Test("distance_point_plan", "((3, 3, 3), (1, 1, 1, -3))", 2 * math.sqrt(3))],
    9: [Test("factorielle", "(0)", 1), Test("factorielle", "(5)", 120),
         Test("combinaisons", "(8, 4)", 70), Test("combinaisons", "(10, 0)", 1),
         Test("proba_binomiale", "(5, 0.2, 2)", 0.2048), Test("proba_binomiale", "(10, 0.9, 10)", 0.9 ** 10),
         Test("plus_petit_n", "(0.05, 0.99)", 90)],
    10: [Test("esperance", "([0, 70, 100, 170], [0.19, 0.06, 0.51, 0.24])", 96),
         Test("variance", "([0, 70, 100, 170], [0.19, 0.06, 0.51, 0.24])", 3114, tol=1e-6),
         Test("borne_bt", "(25, 10)", 0.25), Test("n_minimal", "(2, 0.5, 0.05)", 160),
         Test("n_minimal", "(1728, 6, 0.15)", 320)],
}


def _appeler(mod, t):
    """Renvoie le résultat de l'appel décrit par le test, évalué dans l'espace du fichier de l'élève."""
    espace = dict(vars(mod))
    espace["math"] = math
    return eval(t.fonction + t.appel, espace)  # noqa: S307 - expressions écrites ici, pas par l'élève


def _charger(chemin):
    spec = importlib.util.spec_from_file_location("eleve_" + Path(chemin).stem, chemin)
    mod = importlib.util.module_from_spec(spec)
    sys.path.insert(0, str(Path(chemin).resolve().parent))
    try:
        spec.loader.exec_module(mod)
    finally:
        sys.path.pop(0)
    return mod


def verifier(module, chemin, sortie=print):
    """Lance les tests du module (numéro interne) sur le fichier. Renvoie (réussis, total)."""
    try:
        mod = _charger(chemin)
    except FileNotFoundError:
        sortie(f"Fichier introuvable : {chemin}. Crée-le avec : python -m robot_maths nouveau T{module + 1}")
        return 0, 0
    except Exception as err:  # le fichier de l'élève peut contenir n'importe quelle erreur
        sortie(f"Le fichier ne se lance pas : {type(err).__name__} : {err}")
        return 0, 0
    if module not in TESTS:
        sortie(f"Pas de vérification pour le module {module}.")
        return 0, 0
    ok = total = 0
    for n in [module]:
        for t in TESTS[n]:
            total += 1
            nom = t.fonction + t.appel
            if not hasattr(mod, t.fonction):
                sortie(f"  [ ] {nom} : fonction absente")
                continue
            try:
                r = _appeler(mod, t)
            except NotImplementedError:
                sortie(f"  [ ] {nom} : à écrire")
                continue
            except Exception as err:
                sortie(f"  [x] {nom} : erreur {type(err).__name__} : {err}")
                continue
            bon = t.comparer(r, t.attendu) if t.comparer else _proche(r, t.attendu, t.tol)
            if bon:
                ok += 1
                sortie(f"  [v] {nom}")
            else:
                sortie(f"  [x] {nom} : obtenu {r!r}, le calcul à la main donne {_joli(t.attendu)}")
    sortie(f"\n{ok} / {total} vérifications réussies.")
    return ok, total


def _joli(v):
    if isinstance(v, float):
        return f"{v:.6g}"
    if isinstance(v, (list, tuple)):
        return "(" + ", ".join(_joli(x) for x in v) + ")"
    return repr(v)
