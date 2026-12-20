import json
import math
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE))

from robot_maths import banque, expr, progression as pg, verif  # noqa: E402


class Lecture(unittest.TestCase):
    def test_formes_acceptees(self):
        cas = {"3,61": 3.61, "-2,25": -2.25, "−2,25 %": -2.25, "√13": math.sqrt(13), "sqrt(13)": math.sqrt(13),
               "5pi/6": 5 * math.pi / 6, "5π/6": 5 * math.pi / 6, "pi/4": math.pi / 4, "sqrt(2)/2": math.sqrt(2) / 2,
               "-sqrt2/2": -math.sqrt(2) / 2, "2√3": 2 * math.sqrt(3), "1/7": 1 / 7, "0,92^4": 0.92 ** 4,
               "1-0,92^4": 1 - 0.92 ** 4, "4e^-2": 4 * math.exp(-2), "e^(-1)": math.exp(-1), "(6+√56)/10": (6 + math.sqrt(56)) / 10,
               "3π/2": 3 * math.pi / 2, "2^-1": 0.5, "20/3": 20 / 3}
        for t, v in cas.items():
            self.assertAlmostEqual(expr.lire(t), v, msg=t)

    def test_formes_refusees(self):
        for t in ["", "abc", "3,6,1", "2+", "(2", "1/0", "x"]:
            with self.assertRaises(expr.ReponseIllisible, msg=t):
                expr.lire(t)

    def test_tolerance(self):
        v = banque.exercice("m2-e1")["champs"][1]
        self.assertTrue(expr.juste(v, "1,90"))
        self.assertTrue(expr.juste(v, "1,902"))
        self.assertFalse(expr.juste(v, "1,8"))
        cycle = banque.exercice("m1-e1")["champs"][0]
        self.assertFalse(expr.juste(cycle, "66"))


class Banque(unittest.TestCase):
    def test_ids_uniques_et_complets(self):
        ids = [e["id"] for _, e in banque.tous_les_exercices()]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual([m["n"] for m in banque.MODULES], list(range(11)))
        for _, e in banque.tous_les_exercices():
            self.assertTrue(e["correction"], e["id"])
            self.assertTrue(e["champs"] or e["id"].startswith("s"), e["id"])
            for c in e["champs"]:
                if c["type"] == "choix":
                    self.assertLess(c["bon"], len(c["options"]))

    def test_valeurs_du_plan(self):
        # valeurs écrites dans « Projet Robot : rattraper les maths de première »
        plan = {("m0-e2", 1): 80.1, ("m0-e3", 0): 150, ("m0-e4", 0): -2.25, ("m1-e1", 0): 67,
                ("m1-e2", 1): 81.7, ("m1-e3", 0): 80, ("m1-e4", 0): 420, ("m2-e1", 1): 1.90,
                ("m2-e3", 1): 1.35, ("m3-e3", 1): 20, ("m4-e1", 0): 3.16, ("m4-e1", 1): 4.75,
                ("m5-e2", 0): 1.41, ("m6-e1", 3): 36.9, ("m6-e2", 1): 3.61, ("m7-e3", 3): 2,
                ("m8-e3", 0): 0.57, ("m8-e4", 0): 0.28, ("m8-e5", 0): 0.0064, ("m9-e3", 2): 1.58,
                ("m9-e4", 0): 13.3}
        for (i, k), v in plan.items():
            c = banque.exercice(i)["champs"][k]
            self.assertTrue(expr.juste(c, str(v).replace(".", ",")), f"{i} champ {k}")

    def test_troncature(self):
        self.assertEqual(banque.tr(math.pi), "3,141…")
        self.assertEqual(banque.tr(2.5), "2,5")
        self.assertEqual(banque.tr(-20.0), "−20")


class Sujets0(unittest.TestCase):
    def test_douze_qcm_par_sujet(self):
        from robot_maths import sujets0
        for s in sujets0.SUJETS:
            self.assertEqual(len(s["parties"][0]["exercices"]), 12)

    def test_calculs(self):
        # vérifications indépendantes des réponses rédigées
        self.assertAlmostEqual(1 - 0.5 - 0.2 - 1 / 6, 2 / 15)
        self.assertEqual(next(n for n in range(30) if 6250 * 1.08 ** n + 3750 >= 19000), 12)
        f = lambda x: x - 5 + 4 / x
        self.assertEqual((f(0.5), f(2), f(8)), (3.5, -1, 3.5))
        P = lambda x: 2 * x * x + x - 10
        self.assertEqual((P(-2.5), P(2)), (0, 0))
        g = lambda x: (4 * x * x - 14 * x + 8) * math.exp(0.5 * x)
        h = 1e-6
        for x in (-4, -1, 0.5, 2.7):
            self.assertAlmostEqual((g(x + h) - g(x - h)) / (2 * h), P(x) * math.exp(0.5 * x), places=4)


class Verificateur(unittest.TestCase):
    @unittest.skipUnless((RACINE / "prof" / "solutions" / "robot.py").exists(), "solutions de référence absentes")
    def test_solutions_de_reference(self):
        ok, total = verif.verifier(10, RACINE / "prof" / "solutions" / "robot.py", sortie=lambda *_: None)
        self.assertEqual(ok, total)

    def test_squelettes_se_chargent(self):
        for n in range(10):
            ok, total = verif.verifier(n, RACINE / "robot_maths" / "squelettes" / f"module{n}.py", sortie=lambda *_: None)
            self.assertEqual((ok, total > 0), (0, True), n)


class Sauvegarde(unittest.TestCase):
    def test_aller_retour(self):
        etat = pg.vide()
        pg.noter(etat, "m1-e1", False, "oublié le signe")
        pg.noter(etat, "m1-e1", True)
        etat["suivi"]["phase1"] = True
        autre = pg.fusionner(pg.vide(), pg.code(etat))
        self.assertEqual(autre["ex"]["m1-e1"]["h"], etat["ex"]["m1-e1"]["h"])
        self.assertEqual(autre["ex"]["m1-e1"]["note"], "oublié le signe")
        self.assertTrue(autre["suivi"]["phase1"])
        self.assertEqual(pg.statut(autre, "m1-e1")[0], "reussi")

    def test_terminal(self):
        with tempfile.TemporaryDirectory() as d:
            env = dict(os.environ, ROBOT_MATHS_PROGRESSION=str(Path(d) / "p.json"))
            entree = "40\n-21\nsigne de b\n"
            r = subprocess.run([sys.executable, "-m", "robot_maths", "reviser", "0", "--seance", "1"],
                               input=entree, text=True, capture_output=True, cwd=RACINE, env=env)
            self.assertIn("faux", r.stdout)
            etat = json.loads((Path(d) / "p.json").read_text())
            self.assertEqual(etat["ex"]["m0-e1"]["note"], "signe de b")
            self.assertEqual(pg.statut(etat, "m0-e1")[0], "attente")


if __name__ == "__main__":
    unittest.main()
