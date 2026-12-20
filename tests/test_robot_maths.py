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
        c = banque.exercice("t5-e3")["champs"][0]
        self.assertTrue(expr.juste(c, "80"))
        self.assertFalse(expr.juste(c, "79"))
        ln5 = banque.exercice("t5-e1")["champs"][0]
        self.assertTrue(expr.juste(ln5, "ln5"))
        self.assertTrue(expr.juste(ln5, "1,609"))


class Banque(unittest.TestCase):
    def test_ids_uniques_et_complets(self):
        ids = [e["id"] for _, e in banque.tous_les_exercices()]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual([m["n"] for m in banque.MODULES], list(range(11)))
        self.assertEqual([m["nom"] for m in banque.MODULES], [f"T{k}" for k in range(1, 12)])
        for _, e in banque.tous_les_exercices():
            self.assertTrue(e["correction"], e["id"])
            self.assertTrue(e["champs"] or e["id"].startswith("b26"), e["id"])
            for c in e["champs"]:
                if c["type"] == "choix":
                    self.assertLess(c["bon"], len(c["options"]))

    def test_troncature(self):
        self.assertEqual(banque.tr(math.pi), "3,141…")
        self.assertEqual(banque.tr(2.5), "2,5")
        self.assertEqual(banque.tr(-20.0), "−20")


class Annales(unittest.TestCase):
    def test_bac2026(self):
        # vérifications indépendantes des réponses rédigées (sujet 26-MATJ1ME1)
        self.assertAlmostEqual(0 * .19 + 70 * .06 + 100 * .51 + 170 * .24, 96)
        self.assertAlmostEqual(4900 * .06 + 10000 * .51 + 28900 * .24 - 96 ** 2, 3114)
        self.assertEqual(next(n for n in range(1, 1000) if 1 - 48 / n >= 0.85 - 1e-12), 320)
        self.assertEqual(round(-math.log(0.75) / 0.035 * 10), 82)
        u, n = 20, 0
        while u > 18:
            u, n = 0.965 * u + 0.35 + 0.07 * math.exp(-0.1 * n), n + 1
        self.assertEqual(n, 8)
        self.assertEqual((math.perm(8, 3), math.comb(8, 4)), (336, 70))
        f = lambda x: 1 + 4 * math.log(x + 1) / (x + 1)
        self.assertTrue(f(25) > 1.5 > f(25.1))
        from robot_maths import annales
        self.assertEqual(len(annales.SUJETS[0]["parties"]), 4)


class Verificateur(unittest.TestCase):
    @unittest.skipUnless((RACINE / "prof" / "solutions" / "terminale.py").exists(), "solutions de référence absentes")
    def test_solutions_de_terminale(self):
        for m in banque.MODULES:
            ok, total = verif.verifier(m["n"], RACINE / "prof" / "solutions" / "terminale.py", sortie=lambda *_: None)
            self.assertEqual(ok, total, m["nom"])

    def test_squelettes_se_chargent(self):
        for m in banque.MODULES:
            ok, total = verif.verifier(m["n"], RACINE / "robot_maths" / "squelettes" / m["fichier"], sortie=lambda *_: None)
            self.assertEqual((ok, total > 0), (0, True), m["nom"])


class Sauvegarde(unittest.TestCase):
    def test_aller_retour(self):
        etat = pg.vide()
        pg.noter(etat, "t1-e1", False, "oublié le signe")
        pg.noter(etat, "t1-e1", True)
        etat["suivi"]["t1"] = True
        autre = pg.fusionner(pg.vide(), pg.code(etat))
        self.assertEqual(autre["ex"]["t1-e1"]["h"], etat["ex"]["t1-e1"]["h"])
        self.assertEqual(autre["ex"]["t1-e1"]["note"], "oublié le signe")
        self.assertTrue(autre["suivi"]["t1"])
        self.assertEqual(pg.statut(autre, "t1-e1")[0], "reussi")

    def test_terminal(self):
        with tempfile.TemporaryDirectory() as d:
            env = dict(os.environ, ROBOT_MATHS_PROGRESSION=str(Path(d) / "p.json"))
            entree = "34\n40\noublié de multiplier\n"
            r = subprocess.run([sys.executable, "-m", "robot_maths", "reviser", "T1", "--seance", "1"],
                               input=entree, text=True, capture_output=True, cwd=RACINE, env=env)
            self.assertIn("faux", r.stdout)
            etat = json.loads((Path(d) / "p.json").read_text())
            self.assertEqual(etat["ex"]["t1-e1"]["note"], "oublié de multiplier")
            self.assertEqual(pg.statut(etat, "t1-e1")[0], "attente")


if __name__ == "__main__":
    unittest.main()
