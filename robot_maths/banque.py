"""Banque d'exercices du projet Robot : une seule source pour le terminal et la page web.

Les exercices sont dans robot_maths/terminale.py (modules T1 à T11) et robot_maths/annales.py (sujets du bac).
Ici : les outils communs (troncature, champs de réponse) et les règles du parcours.

Chaque valeur attendue est calculée ici par Python, jamais recopiée à la main.
Notation dans les textes : ^{…} pour un exposant, _{…} pour un indice.
Les nombres affichés sont tronqués (3,605…), jamais arrondis.
"""

import math


def tr(x, d=3):
    """Écrit x à la française, tronqué à d décimales, avec « … » si la valeur continue."""
    if abs(x - round(x)) < 1e-9:
        return f"{round(x)}".replace("-", "−")
    for k in range(1, d + 1):
        if abs(x * 10 ** k - round(x * 10 ** k)) < 1e-9:
            return f"{x:.{k}f}".replace(".", ",").replace("-", "−")
    t = math.trunc(x * 10 ** d) / 10 ** d
    return f"{t:.{d}f}".replace(".", ",").replace("-", "−") + "…"


def nb(label, valeur, tol=None, unite=""):
    c = {"type": "nombre", "label": label, "valeur": valeur}
    if tol is not None:
        c["tol"] = tol
    if unite:
        c["unite"] = unite
    return c


def qcm(label, options, bon):
    return {"type": "choix", "label": label, "options": options, "bon": bon}


def ex(ident, titre, enonce, champs, correction, indice="", seance=1):
    correction = [ligne.replace("….", "…").strip() for ligne in correction]
    return {"id": ident, "titre": titre, "enonce": enonce, "champs": champs,
            "correction": correction, "indice": indice, "seance": seance}


REGLES = ["Le calcul à la main vient avant le code.",
          "Un exercice raté est refait trois jours plus tard.",
          "Chaque chapitre donne une page de formules et quelques lignes dans un cahier d'erreurs.",
          "Un module par jour : s'il n'est pas fini le soir, on passe quand même au suivant. "
          "Ses exercices ratés reviennent au mini-contrôle."]

from .terminale import CALENDRIER, MODULES, SUIVI  # noqa: E402  (terminale importe ex, nb, qcm, tr d'ici)


def tous_les_exercices():
    """Exercices des modules, puis questions des annales (étiquette : nom du module ou titre du sujet)."""
    from . import annales
    for m in MODULES:
        for e in m["exercices"]:
            yield m["nom"], e
    for s, e in annales.exercices_des_sujets():
        yield s["titre"], e


def exercice(ident):
    for _, e in tous_les_exercices():
        if e["id"] == ident:
            return e
    raise KeyError(ident)
