"""Progression de l'élève : historique des essais, notes du cahier d'erreurs, cases du suivi.

Le même format sert à la page web : le « code de sauvegarde » passe de l'un à l'autre.
Un exercice est à refaire 3 jours après son dernier essai raté (règle d'or 2).
"""

import base64
import datetime as dt
import json
import os
from pathlib import Path

FICHIER = Path(os.environ.get("ROBOT_MATHS_PROGRESSION", Path.home() / ".robot_maths" / "progression.json"))
PREFIXE = "RM1:"
DELAI = 3


def aujourdhui():
    return dt.date.today().isoformat()


def vide():
    return {"version": 1, "ex": {}, "suivi": {}, "valides": {}, "maj": ""}


def charger():
    try:
        etat = json.loads(FICHIER.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return vide()
    base = vide()
    base.update(etat)
    return base


def enregistrer(etat):
    etat["maj"] = dt.datetime.now().isoformat(timespec="seconds")
    FICHIER.parent.mkdir(parents=True, exist_ok=True)
    tmp = FICHIER.with_suffix(".tmp")
    tmp.write_text(json.dumps(etat, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(FICHIER)


def noter(etat, ident, reussi, note=None):
    fiche = etat["ex"].setdefault(ident, {"h": [], "note": ""})
    fiche["h"].append([aujourdhui(), bool(reussi)])
    if note:
        fiche["note"] = note


def statut(etat, ident):
    """'neuf', 'reussi', 'a_refaire' (avec la date) ou 'attente'."""
    fiche = etat["ex"].get(ident)
    if not fiche or not fiche["h"]:
        return "neuf", None
    date, ok = fiche["h"][-1]
    if ok:
        return "reussi", None
    due = (dt.date.fromisoformat(date) + dt.timedelta(days=DELAI)).isoformat()
    return ("a_refaire" if due <= aujourdhui() else "attente"), due


def deja_rate(etat, ident):
    return any(not ok for _, ok in etat["ex"].get(ident, {}).get("h", []))


def code(etat):
    brut = json.dumps(etat, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    return PREFIXE + base64.b64encode(brut).decode("ascii")


def fusionner(etat, texte):
    """Ajoute à etat ce que contient un code de sauvegarde (rien n'est effacé)."""
    texte = texte.strip()
    if not texte.startswith(PREFIXE):
        raise ValueError("Ce n'est pas un code de sauvegarde Robot maths (il commence par RM1:).")
    autre = json.loads(base64.b64decode(texte[len(PREFIXE):]).decode("utf-8"))
    for ident, f in autre.get("ex", {}).items():
        moi = etat["ex"].setdefault(ident, {"h": [], "note": ""})
        vus = {tuple(x) for x in moi["h"]}
        moi["h"] = sorted(moi["h"] + [x for x in f.get("h", []) if tuple(x) not in vus], key=lambda x: x[0])
        if f.get("note") and not moi.get("note"):
            moi["note"] = f["note"]
    for n, f in autre.get("code", {}).items():
        etat.setdefault("code", {}).setdefault(n, f)
    for cle in ("suivi", "valides"):
        for k, v in autre.get(cle, {}).items():
            etat[cle][k] = etat[cle].get(k) or v
    return etat
