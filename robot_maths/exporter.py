"""Écrit web/banque.js à partir de banque.py (à relancer après chaque changement de la banque).

    python -m robot_maths.exporter
"""
import json
from pathlib import Path

from . import banque, expr, sujets0

ICI = Path(__file__).resolve().parent


def _prep(e):
    e = dict(e)
    champs = []
    for c in e["champs"]:
        c = dict(c)
        if c["type"] == "nombre":
            c["tol"] = expr.tolerance(c)
            c["affiche"] = banque.tr(c["valeur"])
        champs.append(c)
    e["champs"] = champs
    return e


def donnees():
    modules = []
    for m in banque.MODULES:
        m = dict(m)
        m["exercices"] = [_prep(e) for e in m["exercices"]]
        nom = "robot.py" if m["n"] == 10 else f"module{m['n']}.py"
        m["fichier"] = nom
        m["squelette"] = (ICI / "squelettes" / nom).read_text(encoding="utf-8")
        modules.append(m)
    return {"modules": modules, "suivi": banque.SUIVI, "phase1": banque.PHASE1, "regles": banque.REGLES,
            "verif": (ICI / "verif.py").read_text(encoding="utf-8"),
            "sujets0": [dict(s, parties=[dict(p, exercices=[_prep(e) for e in p["exercices"]]) for p in s["parties"]])
                        for s in sujets0.SUJETS],
            "sujets0_source": sujets0.SOURCE, "sujets0_format": sujets0.FORMAT}


def main():
    cible = Path(__file__).resolve().parent.parent / "web" / "banque.js"
    js = json.dumps(donnees(), ensure_ascii=False, indent=1).replace("<", "\\u003c")
    cible.write_text("// Fichier produit par python -m robot_maths.exporter : ne pas modifier à la main.\n"
                     f"window.BANQUE = {js};\n", encoding="utf-8")
    print(f"{cible} écrit.")


if __name__ == "__main__":
    main()
