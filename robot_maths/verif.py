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


def _f(x):
    return x ** 3 - 6 * x ** 2 + 9 * x


TESTS = {
    0: [Test("can_vers_volts", "(0)", 0), Test("can_vers_volts", "(1023)", 5),
        Test("can_vers_volts", "(512)", 5 * 512 / 1023),
        Test("volts_vers_distance", "(1)", 20), Test("volts_vers_distance", "(3)", 100),
        Test("volts_vers_distance", "(can_vers_volts(512))", 40 * 5 * 512 / 1023 - 20),
        Test("moyenne", "([12, 15, 9, 14])", 12.5), Test("moyenne", "([2.5])", 2.5),
        Test("minimum", "([3, 1, 2, 8])", 1), Test("maximum", "([3, 1, 2, 8])", 8),
        Test("minimum", "([-4, -9, -1])", -9)],
    1: [Test("modele_a", "(0)", 100), Test("modele_a", "(66)", 1), Test("modele_a", "(67)", -0.5),
        Test("modele_b", "(10)", 100 * 0.98 ** 10),
        Test("termes", "(modele_b, 3)", [100, 98, 96.04], tol=1e-9),
        Test("termes", "(modele_a, 100)", 100, comparer=lambda r, a: len(r) == a),
        Test("premier_rang_sous", "(20)", 80), Test("premier_rang_sous", "(50)", 35),
        Test("distance_totale", "(20)", 420), Test("distance_totale", "(1)", 2),
        Test("distance_totale", "(n) pour n de 0 à 50", True,
             comparer=lambda r, a: r is a)],
    2: [Test("racines", "(1, -5, 6)", [2, 3]), Test("racines", "(1, 2, 5)", []),
        Test("racines", "(1, -2, 1)", [1]), Test("racines", "(2, -3, -2)", [-0.5, 2]),
        Test("racines", "(0.5, 0.1, -2)", sorted([(-0.1 - math.sqrt(4.01)), (-0.1 + math.sqrt(4.01))])),
        Test("hauteur", "(0.6)", 2.8), Test("hauteur", "(0)", 1),
        Test("sommet", "(-5, 6, 1)", [0.6, 2.8]),
        Test("vitesse_max_balayage", "(2, 0.001)", (-0.1 + math.sqrt(4.01)), tol=0.002)],
    3: [Test("position", "(4)", 4), Test("vitesse", "(2)", -3), Test("vitesse", "(1)", 0),
        Test("taux", "(position, 2, 0.001)", -3, tol=0.01),
        Test("energie", "(2)", 20), Test("energie", "(1)", 25),
        Test("minimum_balayage", "(energie, 0.5, 5, 0.01)", [2, 20], tol=0.01)],
    4: [Test("tension", "(0)", 0), Test("tension", "(1)", 5 * (1 - math.exp(-1))),
        Test("tension", "(3)", 5 * (1 - math.exp(-3))),
        Test("premier_instant", "(4.5, 0.01)", 2.31, tol=0.001)],
    5: [Test("deg_vers_rad", "(180)", math.pi), Test("deg_vers_rad", "(150)", 5 * math.pi / 6),
        Test("avancer", "((0, 0), math.pi / 4, 2)", [math.sqrt(2), math.sqrt(2)]),
        Test("avancer", "((1, 1), math.pi, 3)", [-2, 1]),
        Test("parcours_carre", "()", [0, 0], tol=1e-9),
        Test("signal", "(0)", 2.5), Test("signal", "(0.005)", 5), Test("signal", "(0.015)", 0)],
    6: [Test("vecteur", "((1, 2), (5, 5))", [4, 3]),
        Test("produit_scalaire", "((2, -1), (1, 2))", 0), Test("produit_scalaire", "((3, -2), (4, 5))", 2),
        Test("norme", "((4, 3))", 5), Test("angle", "((1, 0), (4, 3))", math.degrees(math.acos(0.8))),
        Test("angle", "((2, -1), (1, 2))", 90), Test("al_kashi", "(3, 4, 60)", math.sqrt(13))],
    7: [Test("dans_zone", "((4, 3), (2, 1), 3)", True), Test("dans_zone", "((6, 1), (2, 1), 3)", False),
        Test("distance_point_droite", "((2, 1), 3, 4, -20)", 2),
        Test("distance_point_droite", "((0, 0), 3, 4, -20)", 4),
        Test("projete", "((2, 1), 3, 4, -20)", [3.2, 2.6]),
        Test("instant_detection", "((0, 0), (1, 0), 3, (3, 4, -20), 0.01)", 1.67, tol=0.001)],
    8: [Test("proba_au_moins_une", "(0.08, 4)", 1 - 0.92 ** 4),
        Test("proba_au_moins_une", "(0.5, 1)", 0.5),
        Test("frequence_vrai_obstacle", "(100000)", 0.095 / 0.167, tol=0.02)],
    9: [Test("esperance", "([0, 2, 5], [0.6, 0.3, 0.1])", 1.1),
        Test("variance", "([0, 2, 5], [0.6, 0.3, 0.1])", 2.49),
        Test("ecart_type", "([0, 2, 5], [0.6, 0.3, 0.1])", math.sqrt(2.49)),
        Test("simuler_trajets", "(10000)", 10000, comparer=lambda r, a: len(r) == a),
        Test("moyenne de simuler_trajets(10000)", "", 1.1, tol=0.08)],
}


def _appeler(mod, t):
    """Renvoie le résultat de l'appel décrit par le test, évalué dans l'espace du fichier de l'élève."""
    espace = dict(vars(mod))
    espace["math"] = math
    if t.fonction == "distance_totale" and t.appel.startswith("(n)"):
        return all(abs(mod.distance_totale(n) - n * (n + 1)) < 1e-9 for n in range(51))
    if t.fonction.startswith("moyenne de simuler_trajets"):
        tirages = mod.simuler_trajets(10000)
        return sum(tirages) / len(tirages)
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
    """Lance les tests du module (10 : tous) sur le fichier. Renvoie (réussis, total)."""
    try:
        mod = _charger(chemin)
    except FileNotFoundError:
        sortie(f"Fichier introuvable : {chemin}. Crée-le avec : python -m robot_maths nouveau {module}")
        return 0, 0
    except Exception as err:  # le fichier de l'élève peut contenir n'importe quelle erreur
        sortie(f"Le fichier ne se lance pas : {type(err).__name__} : {err}")
        return 0, 0
    numeros = range(10) if module == 10 else [module]
    ok = total = 0
    for n in numeros:
        if module == 10:
            sortie(f"\nModule {n}")
        for t in TESTS[n]:
            total += 1
            nom = t.fonction + t.appel
            if not hasattr(mod, t.fonction.split(" ")[-1].split("(")[0]) and not t.fonction.startswith("moyenne de"):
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
