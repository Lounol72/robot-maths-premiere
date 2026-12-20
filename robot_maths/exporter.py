"""Écrit web/banque.js à partir de banque.py (à relancer après chaque changement de la banque).

    python -m robot_maths.exporter
"""
import json
from pathlib import Path

from . import annales, banque, expr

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
        m["squelette"] = (ICI / "squelettes" / m["fichier"]).read_text(encoding="utf-8")
        modules.append(m)
    prep = lambda s: dict(s, parties=[dict(p, exercices=[_prep(e) for e in p["exercices"]]) for p in s["parties"]])
    officiels = [prep(s) for s in annales.SUJETS]
    return {"modules": modules, "suivi": banque.SUIVI, "calendrier": banque.CALENDRIER, "regles": banque.REGLES,
            "verif": (ICI / "verif.py").read_text(encoding="utf-8"), "officiels": officiels}


def main():
    cible = Path(__file__).resolve().parent.parent / "web" / "banque.js"
    js = json.dumps(donnees(), ensure_ascii=False, indent=1).replace("<", "\\u003c")
    cible.write_text("// Fichier produit par python -m robot_maths.exporter : ne pas modifier à la main.\n"
                     f"window.BANQUE = {js};\n", encoding="utf-8")
    print(f"{cible} écrit.")


if __name__ == "__main__":
    main()
