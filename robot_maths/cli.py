"""Révisions dans le terminal : python -m robot_maths <commande>."""

import argparse
import re
import shutil
import sys
from pathlib import Path

from . import banque, expr, progression as pg, verif

SQUELETTES = Path(__file__).parent / "squelettes"
VERT, ROUGE, GRIS, GRAS, FIN = "\033[32m", "\033[31m", "\033[2m", "\033[1m", "\033[0m"
if not sys.stdout.isatty():
    VERT = ROUGE = GRIS = GRAS = FIN = ""


def texte(s):
    """Rend la notation ^{…} et _{…} lisible dans un terminal."""
    s = re.sub(r"\^\{([^}]*)\}", lambda m: "^" + (m[1] if len(m[1]) == 1 else f"({m[1]})"), s)
    return re.sub(r"_\{([^}]*)\}", lambda m: "_" + (m[1] if len(m[1]) == 1 else f"{m[1]}"), s)


def module(n):
    for m in banque.MODULES:
        if m["n"] == n:
            return m
    sys.exit(f"Pas de module {n} : les modules vont de 0 à 10.")


def poser(e, etat):
    """Pose un exercice. Renvoie True (réussi), False (raté) ou None (abandon de la séance)."""
    print(f"\n{GRAS}{e['id']} · {texte(e['titre'])}{FIN}")
    print(texte(e["enonce"]))
    if e.get("figure"):
        print(f"{GRIS}(Figure : voir la page web ou le sujet PDF.){FIN}")
    if not e["champs"]:
        return poser_a_la_main(e, etat)
    if all(c["type"] == "choix" for c in e["champs"]):
        print(f"{GRIS}Réponse : le numéro du bon choix. « ! » je sèche, « q » quitter.{FIN}")
    else:
        print(f"{GRIS}Réponse : un nombre (3,61 ; √13 ; 5pi/6 ; -2,25). « ? » indice, « ! » je sèche, « q » quitter.{FIN}")
    resultats, seche = [], False
    for c in e["champs"]:
        if seche:
            resultats.append((c, None, False))
            continue
        if c["type"] == "choix":
            for i, o in enumerate(c["options"], 1):
                print(f"   {i}. {texte(o)}")
        invite = f"  {texte(c['label'])}" + (f" ({c['unite']})" if c.get("unite") else "") + " = "
        while True:
            try:
                rep = input(invite).strip()
            except EOFError:
                return None
            if rep == "q":
                return None
            if rep == "?":
                print("  " + (texte(e["indice"]) or "Pas d'indice : relis la fiche du module."))
                continue
            if rep == "!":
                seche = True
                resultats.append((c, None, False))
                break
            if c["type"] == "choix":
                if rep.isdigit() and 1 <= int(rep) <= len(c["options"]):
                    resultats.append((c, rep, int(rep) - 1 == c["bon"]))
                    break
                print(f"  Tape un numéro entre 1 et {len(c['options'])}.")
                continue
            try:
                resultats.append((c, rep, expr.juste(c, rep)))
                break
            except expr.ReponseIllisible:
                print("  Je n'arrive pas à lire ce nombre. Exemples : 2,5 ; 1/3 ; sqrt(2)/2 ; 3pi/4.")
    reussi = all(ok for _, _, ok in resultats)
    for c, rep, ok in resultats:
        if c["type"] == "choix":
            attendu = c["options"][c["bon"]]
        else:
            attendu = banque.tr(c["valeur"])
        marque = f"{VERT}juste{FIN}" if ok else f"{ROUGE}faux{FIN}, attendu {attendu}"
        print(f"  {texte(c['label'])} : {marque}")
    print(f"{GRAS}Correction{FIN}")
    for ligne in e["correction"]:
        print("  - " + texte(ligne))
    note = None
    if reussi:
        print(f"{VERT}Exercice réussi.{FIN}")
    else:
        print(f"{ROUGE}À refaire dans {pg.DELAI} jours.{FIN}")
        try:
            note = input("  En une ligne, quelle était ton erreur ? (Entrée pour passer) ").strip()
        except EOFError:
            note = ""
    pg.noter(etat, e["id"], reussi, note)
    pg.enregistrer(etat)
    return reussi


def poser_a_la_main(e, etat):
    """Question rédigée : l'élève écrit sur sa copie, lit la correction et dit s'il avait juste."""
    try:
        if input(f"{GRIS}Écris ta réponse sur ta copie, puis Entrée pour la correction (q pour quitter).{FIN} ").strip() == "q":
            return None
    except EOFError:
        return None
    print(f"{GRAS}Correction{FIN}")
    for ligne in e["correction"]:
        print("  - " + texte(ligne))
    while True:
        try:
            rep = input("  Tu avais juste ? (o/n) ").strip().lower()
        except EOFError:
            return None
        if rep in ("o", "n"):
            break
    reussi = rep == "o"
    note = None
    if not reussi:
        try:
            note = input("  En une ligne, quelle était ton erreur ? (Entrée pour passer) ").strip()
        except EOFError:
            note = ""
    pg.noter(etat, e["id"], reussi, note)
    pg.enregistrer(etat)
    return reussi


def cmd_sujet(args):
    from . import sujets0
    import time
    if not 1 <= args.numero <= len(sujets0.SUJETS):
        sys.exit(f"Il y a {len(sujets0.SUJETS)} sujets 0 : python -m robot_maths sujet 1")
    s = sujets0.SUJETS[args.numero - 1]
    print(f"{GRAS}{s['titre']}{FIN}  ({sujets0.SOURCE})")
    for ligne in sujets0.FORMAT:
        print("  " + ligne)
    debut = time.monotonic()
    etat = pg.charger()
    for p in s["parties"]:
        print(f"\n{GRAS}{p['titre']}{FIN}")
        for e in p["exercices"]:
            if poser(e, etat) is None:
                print(f"\nArrêt après {int((time.monotonic() - debut) // 60)} min.")
                return
    print(f"\nSujet terminé en {int((time.monotonic() - debut) // 60)} min (temps prévu : {s['duree']} min).")


def seance(liste, etat):
    faits = justes = 0
    for e in liste:
        r = poser(e, etat)
        if r is None:
            break
        faits += 1
        justes += r
    print(f"\n{justes} / {faits} exercices réussis. Progression enregistrée dans {pg.FICHIER}.")


def a_refaire(etat):
    return [e for _, e in banque.tous_les_exercices() if pg.statut(etat, e["id"])[0] == "a_refaire"]


def cmd_reviser(args):
    etat = pg.charger()
    if args.module is None:
        liste = a_refaire(etat)
        if not liste:
            print("Rien à refaire aujourd'hui. Choisis un module : python -m robot_maths reviser 0")
            return
        print(f"{len(liste)} exercice(s) à refaire aujourd'hui.")
    else:
        m = module(args.module)
        liste = [e for e in m["exercices"] if (args.seance is None or e["seance"] == args.seance)
                 and (args.tout or pg.statut(etat, e["id"])[0] != "reussi")]
        if not liste:
            print("Tous les exercices de ce module sont réussis. Ajoute --tout pour les refaire.")
            return
        print(f"{GRAS}Module {m['n']} : {m['titre']}{FIN}  ({len(liste)} exercices)")
    seance(liste, etat)


def cmd_fiche(args):
    m = module(args.module)
    print(f"{GRAS}Module {m['n']} : {m['titre']}{FIN}")
    print(f"{GRIS}{m['chapitres']}{FIN}\n")
    for ligne in m["fiche"]:
        print("  - " + texte(ligne))
    print(f"\n{GRAS}À coder{FIN}")
    for ligne in m["code"]:
        print("  - " + texte(ligne))
    print(f"\n{GRAS}Réussite{FIN} : {m['reussite']}")


def cmd_suivi(args):
    etat = pg.charger()
    print(f"{GRAS}Avancement par module{FIN}")
    for m in banque.MODULES:
        ids = [e["id"] for e in m["exercices"]]
        ok = sum(pg.statut(etat, i)[0] == "reussi" for i in ids)
        barre = "#" * round(20 * ok / len(ids))
        valide = " validé" if etat["valides"].get(str(m["n"])) else ""
        print(f"  {m['n']:>2} {barre:<20} {ok:>2}/{len(ids)}  {m['titre']}{VERT}{valide}{FIN}")
    n = len(a_refaire(etat))
    attente = [(pg.statut(etat, e["id"])[1], e["id"]) for _, e in banque.tous_les_exercices()
               if pg.statut(etat, e["id"])[0] == "attente"]
    print(f"\nÀ refaire aujourd'hui : {n}." + (f" Prochain : {min(attente)[1]} le {min(attente)[0]}." if attente else ""))


def cmd_erreurs(args):
    etat = pg.charger()
    lignes = [(m, e) for m, e in banque.tous_les_exercices() if pg.deja_rate(etat, e["id"])]
    if not lignes:
        print("Cahier d'erreurs vide pour l'instant.")
        return
    for m, e in lignes:
        st, due = pg.statut(etat, e["id"])
        etiquette = {"reussi": f"{VERT}corrigé{FIN}", "a_refaire": f"{ROUGE}à refaire{FIN}",
                     "attente": f"à refaire le {due}"}[st]
        note = etat["ex"][e["id"]].get("note") or "—"
        print(f"  {e['id']:<7} {texte(e['titre'])} ({etiquette})\n          {GRIS}{note}{FIN}")


def cmd_valider(args):
    etat = pg.charger()
    m = module(args.module)
    etat["valides"][str(m["n"])] = True
    pg.enregistrer(etat)
    print(f"Module {m['n']} validé. Critère : {m['reussite']}")


def cmd_nouveau(args):
    nom = "robot.py" if args.module == 10 else f"module{args.module}.py"
    cible = Path.cwd() / nom
    if cible.exists():
        sys.exit(f"{nom} existe déjà ici : je ne l'écrase pas.")
    shutil.copy(SQUELETTES / nom, cible)
    print(f"{nom} créé. Écris les fonctions, puis : python -m robot_maths verifier {args.module}")


def cmd_verifier(args):
    chemin = args.fichier or ("robot.py" if args.module == 10 else f"module{args.module}.py")
    print(f"{GRAS}Vérification de {chemin}{FIN}")
    verif.verifier(args.module, chemin)


def cmd_code(args):
    print("Code de sauvegarde (à coller dans la page web, onglet Sauvegarde) :\n")
    print(pg.code(pg.charger()))


def cmd_importer(args):
    etat = pg.charger()
    try:
        pg.fusionner(etat, args.code)
    except ValueError as err:
        sys.exit(str(err))
    pg.enregistrer(etat)
    print("Progression ajoutée.")


def cmd_fichiers(args):
    """Écrit dans le dossier courant le code tapé dans la page web (après « importer »)."""
    codes = pg.charger().get("code", {})
    if not codes:
        sys.exit("Aucun code enregistré. Copie d'abord ton code de sauvegarde depuis la page : python -m robot_maths importer RM1:...")
    for n, f in sorted(codes.items(), key=lambda x: int(x[0])):
        nom = "robot.py" if int(n) == 10 else f"module{n}.py"
        cible = Path.cwd() / nom
        if not f.get("txt"):
            continue
        if cible.exists():
            print(f"{nom} existe déjà : je ne l'écrase pas.")
            continue
        cible.write_text(f["txt"], encoding="utf-8")
        print(f"{nom} écrit.")


def principal(argv=None):
    p = argparse.ArgumentParser(prog="python -m robot_maths",
                                description="Révisions du projet Robot : maths de première.")
    s = p.add_subparsers(dest="cmd", required=True, metavar="commande")
    r = s.add_parser("reviser", help="exercices d'un module, ou ceux à refaire aujourd'hui")
    r.add_argument("module", type=int, nargs="?")
    r.add_argument("--seance", type=int, choices=[1, 2], help="1 : application ; 2 : exercices types")
    r.add_argument("--tout", action="store_true", help="refaire aussi les exercices réussis")
    r.set_defaults(f=cmd_reviser)
    for nom, f, aide in (("fiche", cmd_fiche, "fiche de formules d'un module"),
                         ("valider", cmd_valider, "marquer un module validé"),
                         ("nouveau", cmd_nouveau, "créer le fichier à coder du module")):
        x = s.add_parser(nom, help=aide)
        x.add_argument("module", type=int)
        x.set_defaults(f=f)
    v = s.add_parser("verifier", help="vérifier les fonctions du robot que tu as codées")
    v.add_argument("module", type=int)
    v.add_argument("fichier", nargs="?")
    v.set_defaults(f=cmd_verifier)
    sj = s.add_parser("sujet", help="faire un des deux sujets 0 de l'épreuve anticipée")
    sj.add_argument("numero", type=int)
    sj.set_defaults(f=cmd_sujet)
    s.add_parser("suivi", help="avancement de chaque module").set_defaults(f=cmd_suivi)
    s.add_parser("erreurs", help="cahier d'erreurs").set_defaults(f=cmd_erreurs)
    s.add_parser("code", help="code de sauvegarde pour la page web").set_defaults(f=cmd_code)
    s.add_parser("fichiers", help="écrire ici le code tapé dans la page web").set_defaults(f=cmd_fichiers)
    i = s.add_parser("importer", help="reprendre la progression de la page web")
    i.add_argument("code")
    i.set_defaults(f=cmd_importer)
    args = p.parse_args(argv)
    args.f(args)
