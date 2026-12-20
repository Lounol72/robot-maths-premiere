"""Banque d'exercices du projet Robot : une seule source pour le terminal et la page web.

Chaque valeur attendue est calculée ici par Python, jamais recopiée à la main.
Notation dans les textes : ^{…} pour un exposant, _{…} pour un indice.
Les nombres affichés sont tronqués (3,605…), jamais arrondis.
"""

import math
from math import comb, cos, exp, pi, sin, sqrt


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


# ---------------------------------------------------------------- module 0
def _m0():
    a = (100 - 20) / (3 - 1)
    b = 20 - a * 1
    v512 = 5 * 512 / 1023
    d512 = 40 * v512 - 20
    r_led = (5 - 2) / 0.020
    glob = (1.15 * 0.85 - 1) * 100
    n60 = (60 + 20) / 40 * 1023 / 5
    return [
        ex("m0-e1", "Étalonner le capteur",
           "Le capteur donne 1,0 V à 20 cm et 3,0 V à 100 cm. La distance est une fonction affine "
           "de la tension : d = aV + b. Trouver a et b.",
           [nb("a", round(a)), nb("b", round(b))],
           [f"a = (100 − 20) / (3 − 1) = 80 / 2 = {tr(a)}.",
            f"b : 20 = {tr(a)} × 1 + b, donc b = {tr(b)}.",
            "Donc d = 40V − 20. Vérification : 40 × 3 − 20 = 100. "],
           "Le coefficient a est le taux de variation : (d₂ − d₁) / (V₂ − V₁)."),
        ex("m0-e2", "Du nombre lu à la distance",
           "Le capteur renvoie n = 512. Avec V = 5n/1023 et d = 40V − 20, calculer V puis d.",
           [nb("V", v512, unite="V"), nb("d", d512, tol=0.05, unite="cm")],
           [f"V = 5 × 512 / 1023 = {tr(v512)} V.",
            f"d = 40 × {tr(v512)} − 20 = {tr(d512)} cm.",
            "Garder la valeur exacte de V dans la calculatrice pour calculer d."],
           "Calcule V d'abord, sans l'arrondir, puis remplace dans d."),
        ex("m0-e3", "Résistance de la LED",
           "Une LED demande 2 V et 20 mA. Elle est alimentée en 5 V. Quelle résistance placer en série ? "
           "(loi d'Ohm : U = R × I)",
           [nb("R", round(r_led), unite="Ω")],
           ["La résistance reçoit la tension restante : 5 − 2 = 3 V.",
            "20 mA = 0,020 A.",
            f"R = U / I = 3 / 0,020 = {tr(r_led)} Ω."],
           "Convertis les milliampères en ampères avant de diviser."),
        ex("m0-e4", "Hausse puis baisse",
           "Une valeur augmente de 15 %, puis diminue de 15 %. Quelle est l'évolution globale en % ? "
           "(négatif pour une baisse)",
           [nb("évolution", glob, tol=0.01, unite="%")],
           ["Coefficients : 1 + 15/100 = 1,15 puis 1 − 15/100 = 0,85.",
            f"Coefficient global : 1,15 × 0,85 = {tr(1.15 * 0.85, 4)}.",
            f"Évolution : {tr(1.15 * 0.85, 4)} − 1 = {tr(glob / 100, 4)}, soit {tr(glob)} %.",
            "Une hausse puis une baisse du même pourcentage ne se compensent pas."],
           "Multiplie les coefficients multiplicateurs, n'additionne pas les pourcentages."),
        ex("m0-e5", "Coefficient d'une baisse",
           "Quel est le coefficient multiplicateur d'une baisse de 8 % ?",
           [nb("coefficient", 0.92, tol=1e-9)],
           ["Baisse de t % : coefficient 1 − t/100.", "1 − 8/100 = 0,92."], seance=2),
        ex("m0-e6", "Taux d'évolution",
           "Le prix d'un capteur passe de 80 € à 92 €. Quel est le taux d'évolution en % ?",
           [nb("taux", 15, unite="%")],
           ["Taux = (valeur finale − valeur initiale) / valeur initiale.",
            "(92 − 80) / 80 = 12 / 80 = 0,15, soit 15 %."], seance=2),
        ex("m0-e7", "Taux réciproque",
           "Après une hausse de 25 %, quelle évolution en % ramène à la valeur de départ ? "
           "(négatif pour une baisse)",
           [nb("évolution", -20, unite="%")],
           ["Coefficient de la hausse : 1,25.",
            "Coefficient réciproque : 1 / 1,25 = 0,8.",
            "0,8 − 1 = −0,2 : une baisse de 20 %, et non de 25 %."],
           "Le coefficient réciproque de c est 1/c.", seance=2),
        ex("m0-e8", "Fonction affine par deux points",
           "Une fonction affine f vérifie f(2) = 7 et f(5) = 16. Écrire f(x) = ax + b.",
           [nb("a", 3), nb("b", 1)],
           ["a = (16 − 7) / (5 − 2) = 9 / 3 = 3.", "7 = 3 × 2 + b, donc b = 1.",
            "Vérification : 3 × 5 + 1 = 16."], seance=2),
        ex("m0-e9", "Identité remarquable",
           "Développer (2x − 3)² sous la forme ax² + bx + c.",
           [nb("a", 4), nb("b", -12), nb("c", 9)],
           ["(a − b)² = a² − 2ab + b².", "(2x)² − 2 × 2x × 3 + 3² = 4x² − 12x + 9."], seance=2),
        ex("m0-e10", "Quel nombre pour 60 cm ?",
           "Quel nombre n le capteur renvoie-t-il pour un obstacle à 60 cm ? "
           "(d = 40V − 20 et V = 5n/1023 ; n est un entier : donner l'entier le plus proche)",
           [nb("n", round(n60))],
           ["60 = 40V − 20, donc V = 80 / 40 = 2 V.",
            f"2 = 5n / 1023, donc n = 2 × 1023 / 5 = {tr(n60)}.",
            f"Le capteur renvoie l'entier le plus proche : {round(n60)}."],
           "Remonte la chaîne à l'envers : d → V → n.", seance=2),
    ]


# ---------------------------------------------------------------- module 1
def _m1():
    vide = next(n for n in range(1000) if 100 - 1.5 * n < 0)
    v10 = 100 * 0.98 ** 10
    seuil = next(n for n in range(1000) if 100 * 0.98 ** n < 20)
    croise = next(n for n in range(1, 1000) if 100 - 1.5 * n < 100 * 0.98 ** n)
    return [
        ex("m1-e1", "Modèle A : batterie vide",
           "Modèle A : la batterie démarre à 100 % et perd 1,5 point par cycle : uₙ = 100 − 1,5n. "
           "Au bout de quel cycle la charge devient-elle négative (batterie vide) ?",
           [nb("cycle", vide)],
           ["uₙ < 0 ⇔ 100 − 1,5n < 0 ⇔ n > 100 / 1,5 = 66,666…",
            f"u_{{66}} = {tr(100 - 1.5 * 66)} et u_{{67}} = {tr(100 - 1.5 * 67)}.",
            f"La batterie est vide au cycle {vide}."],
           "Résous l'inéquation, puis vérifie les deux entiers autour de la solution."),
        ex("m1-e2", "Modèle B : charge au cycle 10",
           "Modèle B : la batterie perd 2 % de sa charge à chaque cycle : vₙ = 100 × 0,98ⁿ. "
           "Donner le sens de variation de la suite, puis calculer v_{10}.",
           [qcm("sens de variation", ["croissante", "décroissante", "constante"], 1),
            nb("v_{10}", v10, unite="%")],
           ["Suite géométrique de premier terme 100 > 0 et de raison q = 0,98.",
            "0 < q < 1 : la suite est décroissante.",
            f"v_{{10}} = 100 × 0,98^{{10}} = {tr(v10)} %."],
           "Perdre 2 % revient à multiplier par 0,98."),
        ex("m1-e3", "Seuil de 20 %",
           "Dans le modèle B, à partir de quel cycle la charge passe-t-elle sous 20 % ? "
           "Écris d'abord l'algorithme de seuil à la main.",
           [nb("cycle", seuil)],
           ["Algorithme : n ← 0, v ← 100 ; tant que v ≥ 20 : n ← n + 1, v ← 0,98 × v.",
            f"v_{{{seuil - 1}}} = {tr(100 * 0.98 ** (seuil - 1))} ≥ 20 et v_{{{seuil}}} = {tr(100 * 0.98 ** seuil)} < 20.",
            f"Réponse : cycle {seuil}."],
           "À la calculatrice, utilise le tableau de valeurs de 100 × 0,98ⁿ autour de n = 80."),
        ex("m1-e4", "Distance totale",
           "Au cycle k, le robot parcourt 2k mètres. La distance totale après n cycles vaut "
           "2 + 4 + … + 2n = n(n + 1). Calculer cette distance pour n = 20.",
           [nb("distance", 20 * 21, unite="m")],
           ["1 + 2 + … + n = n(n + 1)/2, donc 2 + 4 + … + 2n = 2 × n(n + 1)/2 = n(n + 1).",
            "Pour n = 20 : 20 × 21 = 420 m."],
           "Mets 2 en facteur dans la somme."),
        ex("m1-e5", "Suite arithmétique",
           "(uₙ) est arithmétique de premier terme u₀ = 5 et de raison 3. "
           "Calculer u_{20}, puis S = u₀ + u₁ + … + u_{20}.",
           [nb("u_{20}", 65), nb("S", 21 * (5 + 65) // 2)],
           ["uₙ = u₀ + nr, donc u_{20} = 5 + 20 × 3 = 65.",
            "S = (nombre de termes) × (premier + dernier) / 2.",
            "De u₀ à u_{20} il y a 21 termes : S = 21 × (5 + 65) / 2 = 735."],
           "Attention : de u₀ à u_{20}, il y a 21 termes.", seance=2),
        ex("m1-e6", "Suite géométrique",
           "(uₙ) est géométrique de premier terme u₀ = 3 et de raison 2. "
           "Calculer u₅, puis S = u₀ + u₁ + … + u₅.",
           [nb("u₅", 3 * 2 ** 5), nb("S", 3 * (2 ** 6 - 1))],
           ["uₙ = u₀ × qⁿ, donc u₅ = 3 × 2⁵ = 96.",
            "S = u₀ × (1 − q^{nombre de termes}) / (1 − q) = 3 × (1 − 2⁶) / (1 − 2) = 189."], seance=2),
        ex("m1-e7", "Reconnaître une suite",
           "u₀ = 200 et u_{n+1} = 1,05 × uₙ. Quelle est la nature de la suite ? Calculer u₃.",
           [qcm("nature", ["arithmétique de raison 1,05", "géométrique de raison 1,05",
                           "ni l'une ni l'autre"], 1),
            nb("u₃", 200 * 1.05 ** 3, tol=0.001)],
           ["On passe d'un terme au suivant en multipliant par 1,05 : suite géométrique.",
            f"u₃ = 200 × 1,05³ = {tr(200 * 1.05 ** 3, 4)}."], seance=2),
        ex("m1-e8", "Retrouver la raison",
           "(uₙ) est arithmétique avec u₃ = 11 et u₈ = 26. Trouver la raison r et u₀.",
           [nb("r", 3), nb("u₀", 2)],
           ["u₈ = u₃ + 5r, donc 26 = 11 + 5r et r = 3.", "u₃ = u₀ + 3r, donc u₀ = 11 − 9 = 2."],
           "Entre u₃ et u₈, on ajoute 5 fois la raison.", seance=2),
        ex("m1-e9", "Quel modèle se vide le plus vite ?",
           "Au début, le modèle A (100 − 1,5n) est au-dessus du modèle B (100 × 0,98ⁿ). "
           "À partir de quel cycle n ≥ 1 le modèle A passe-t-il sous le modèle B ?",
           [nb("cycle", croise)],
           [f"Au cycle {croise - 1} : A = {tr(100 - 1.5 * (croise - 1))}, B = {tr(100 * 0.98 ** (croise - 1))}.",
            f"Au cycle {croise} : A = {tr(100 - 1.5 * croise)}, B = {tr(100 * 0.98 ** croise)}.",
            "Le modèle B perd beaucoup au début puis de moins en moins : A finit par passer dessous."],
           "Compare les deux tableaux de valeurs à la calculatrice, de 10 en 10, puis affine.", seance=2),
        ex("m1-e10", "Limite",
           "Que devient vₙ = 100 × 0,98ⁿ quand n devient très grand ?",
           [qcm("limite", ["elle tend vers 0", "elle tend vers 100", "elle devient négative",
                           "elle tend vers 98"], 0)],
           ["0 < 0,98 < 1, donc 0,98ⁿ tend vers 0.", "vₙ tend vers 0 sans jamais devenir négative."],
           seance=2),
    ]


# ---------------------------------------------------------------- module 2
def _m2():
    d1 = 0.1 ** 2 + 4 * 0.5 * 2
    vmax = (-0.1 + sqrt(d1)) / (2 * 0.5)
    d2 = 6 ** 2 + 4 * 5 * 1
    t_sol = (6 + sqrt(d2)) / 10
    return [
        ex("m2-e1", "Vitesse maximale avant l'obstacle",
           "La distance d'arrêt vaut d(v) = 0,1v + 0,5v². Un obstacle est à 2 m. "
           "Résoudre 0,5v² + 0,1v − 2 ≤ 0 : donner Δ puis la vitesse maximale (v > 0).",
           [nb("Δ", d1, tol=1e-6), nb("v max", vmax, unite="m/s")],
           [f"Δ = b² − 4ac = 0,1² − 4 × 0,5 × (−2) = {tr(d1)}.",
            f"Racines : (−0,1 ± √{tr(d1)}) / 1. La racine positive vaut {tr(vmax)}.",
            "Le trinôme est négatif entre ses racines (a > 0) : v ≤ " + tr(vmax) + " m/s."],
           "Attention au signe de c : c = −2."),
        ex("m2-e2", "Forme canonique de la trajectoire",
           "La balle a pour hauteur h(t) = −5t² + 6t + 1. Écrire h(t) = −5(t − α)² + β.",
           [nb("α", 0.6, tol=1e-6), nb("β", 2.8, tol=1e-6)],
           ["α = −b / (2a) = −6 / (−10) = 0,6.",
            "β = h(0,6) = −5 × 0,36 + 3,6 + 1 = 2,8.",
            "Hauteur maximale 2,8 m, atteinte à t = 0,6 s."],
           "α = −b/(2a), puis β = h(α)."),
        ex("m2-e3", "Retour au sol",
           "Quand la balle h(t) = −5t² + 6t + 1 touche-t-elle le sol ? Donner Δ et t (t > 0).",
           [nb("Δ", d2), nb("t", t_sol, unite="s")],
           [f"Δ = 6² − 4 × (−5) × 1 = {d2}.",
            f"t = (−6 − √{d2}) / (−10) = (6 + √{d2}) / 10 = {tr(t_sol)} s.",
            f"L'autre racine, {tr((6 - sqrt(d2)) / 10)}, est négative : on l'écarte."],
           "Résous h(t) = 0 et garde la solution positive."),
        ex("m2-e4", "Factoriser et résoudre",
           "Factoriser x² − 5x + 6, puis résoudre x² − 5x + 6 < 0. La solution est un intervalle : "
           "donner ses bornes.",
           [nb("plus petite racine", 2), nb("plus grande racine", 3),
            qcm("solution", ["]2 ; 3[", "[2 ; 3]", "]−∞ ; 2[ ∪ ]3 ; +∞["], 0)],
           ["Δ = 25 − 24 = 1, racines (5 ± 1)/2 : 2 et 3.", "x² − 5x + 6 = (x − 2)(x − 3).",
            "a = 1 > 0 : le trinôme est négatif entre les racines, bornes exclues (inégalité stricte)."],
           "Signe de a à l'extérieur des racines, signe contraire entre elles."),
        ex("m2-e5", "Équation à deux solutions",
           "Résoudre 2x² − 3x − 2 = 0.",
           [nb("plus petite solution", -0.5, tol=1e-6), nb("plus grande solution", 2)],
           ["Δ = 9 + 16 = 25.", "x = (3 − 5)/4 = −0,5 ou x = (3 + 5)/4 = 2."], seance=2),
        ex("m2-e6", "Discriminant négatif",
           "Combien de solutions réelles a l'équation x² + 2x + 5 = 0 ?",
           [nb("Δ", -16), nb("nombre de solutions", 0)],
           ["Δ = 4 − 20 = −16 < 0 : aucune solution réelle.",
            "Le trinôme garde le signe de a = 1 : il est toujours positif."], seance=2),
        ex("m2-e7", "Forme canonique",
           "Écrire x² − 6x + 11 sous la forme (x − α)² + β.",
           [nb("α", 3), nb("β", 2)],
           ["x² − 6x = (x − 3)² − 9.", "x² − 6x + 11 = (x − 3)² − 9 + 11 = (x − 3)² + 2."], seance=2),
        ex("m2-e8", "Factoriser sans Δ",
           "Factoriser 3x² − 12 et donner ses racines.",
           [nb("plus petite racine", -2), nb("plus grande racine", 2)],
           ["3x² − 12 = 3(x² − 4) = 3(x − 2)(x + 2).", "Racines : −2 et 2."],
           "Mets 3 en facteur, puis reconnais a² − b².", seance=2),
        ex("m2-e9", "Signe d'un trinôme",
           "Sur quel ensemble a-t-on −x² + 4x − 3 ≥ 0 ?",
           [qcm("ensemble", ["[1 ; 3]", "]1 ; 3[", "]−∞ ; 1] ∪ [3 ; +∞[", "ℝ"], 0)],
           ["Δ = 16 − 12 = 4, racines (−4 ± 2)/(−2) : 1 et 3.",
            "a = −1 < 0 : le trinôme est positif entre les racines.",
            "Inégalité large : bornes comprises, [1 ; 3]."], seance=2),
        ex("m2-e10", "Distance d'arrêt",
           "Avec d(v) = 0,1v + 0,5v², quelle distance faut-il au robot pour s'arrêter à 3 m/s ?",
           [nb("d(3)", 0.1 * 3 + 0.5 * 9, tol=1e-6, unite="m")],
           ["d(3) = 0,3 + 0,5 × 9 = 0,3 + 4,5 = 4,8 m.",
            "À 3 m/s, il faut plus du double de la distance d'arrêt à 2 m/s (2,2 m)."], seance=2),
    ]


# ---------------------------------------------------------------- module 3
def _m3():
    return [
        ex("m3-e1", "Vitesse et variations",
           "La position du robot vaut x(t) = t³ − 6t² + 9t sur [0 ; 4]. Calculer x'(t), ses racines, "
           "puis x(1) et x(3).",
           [nb("plus petite racine de x'", 1), nb("plus grande racine de x'", 3),
            nb("x(1)", 4), nb("x(3)", 0),
            qcm("sur [1 ; 3], x est", ["croissante", "décroissante"], 1)],
           ["x'(t) = 3t² − 12t + 9 = 3(t² − 4t + 3) = 3(t − 1)(t − 3).",
            "x' > 0 sur [0 ; 1[ et ]3 ; 4], x' < 0 sur ]1 ; 3[.",
            "x(0) = 0, x(1) = 4, x(3) = 0, x(4) = 4.",
            "Le robot avance jusqu'à 4 m, recule jusqu'à 0, puis repart."],
           "Factorise x'(t) par 3, puis cherche les racines du trinôme."),
        ex("m3-e2", "Tangente en t = 2",
           "Pour x(t) = t³ − 6t² + 9t, donner l'équation de la tangente en t = 2 sous la forme y = mt + p.",
           [nb("m", -3), nb("p", 8)],
           ["x(2) = 8 − 24 + 18 = 2 et x'(2) = 12 − 24 + 9 = −3.",
            "y = x'(2)(t − 2) + x(2) = −3(t − 2) + 2 = −3t + 8."],
           "y = f'(a)(x − a) + f(a)."),
        ex("m3-e3", "Consommation minimale",
           "Pour parcourir 10 m à la vitesse v, le robot consomme E(v) = 20/v + 5v (en J). "
           "Pour quelle vitesse la consommation est-elle minimale ? Que vaut-elle ?",
           [nb("v", 2, unite="m/s"), nb("E minimale", 20, unite="J")],
           ["E'(v) = −20/v² + 5.", "E'(v) = 0 ⇔ v² = 4 ⇔ v = 2 (v > 0).",
            "E' < 0 avant 2, E' > 0 après : minimum en v = 2.",
            "E(2) = 10 + 10 = 20 J."],
           "La dérivée de 1/v est −1/v²."),
        ex("m3-e4", "Nombre dérivé d'un polynôme",
           "f(x) = 4x³ − 2x² + x − 7. Calculer f'(1).",
           [nb("f'(1)", 9)],
           ["f'(x) = 12x² − 4x + 1.", "f'(1) = 12 − 4 + 1 = 9."], seance=2),
        ex("m3-e5", "Taux de variation",
           "Calculer le taux de variation de f(x) = x² entre 1 et 3.",
           [nb("taux", 4)],
           ["(f(3) − f(1)) / (3 − 1) = (9 − 1) / 2 = 4.",
            "C'est la pente de la corde, pas encore le nombre dérivé."], seance=2),
        ex("m3-e6", "Dérivée d'un produit",
           "f(x) = (2x + 1)(x − 3). Calculer f'(0).",
           [nb("f'(0)", -5)],
           ["(uv)' = u'v + uv' : f'(x) = 2(x − 3) + (2x + 1) × 1 = 4x − 5.", "f'(0) = −5.",
            "Contrôle : f(x) = 2x² − 5x − 3, f'(x) = 4x − 5."], seance=2),
        ex("m3-e7", "Dérivée d'un quotient",
           "g(x) = (x + 1)/(x − 2) pour x ≠ 2. Calculer g'(3).",
           [nb("g'(3)", -3)],
           ["(u/v)' = (u'v − uv')/v².", "g'(x) = ((x − 2) − (x + 1)) / (x − 2)² = −3/(x − 2)².",
            "g'(3) = −3/1 = −3."], seance=2),
        ex("m3-e8", "Optimiser un rectangle",
           "Un enclos rectangulaire pour le robot a un périmètre de 20 m. Une largeur vaut x. "
           "Pour quel x l'aire est-elle maximale ? Que vaut-elle ?",
           [nb("x", 5, unite="m"), nb("aire", 25, unite="m²")],
           ["L'autre côté vaut 10 − x, l'aire A(x) = x(10 − x) = 10x − x².",
            "A'(x) = 10 − 2x, nul en x = 5, positif avant, négatif après.",
            "A(5) = 25 m² : le carré est le meilleur rectangle."], seance=2),
        ex("m3-e9", "Racine carrée",
           "f(x) = √x. Calculer f'(4).",
           [nb("f'(4)", 0.25, tol=1e-6)],
           ["(√x)' = 1/(2√x).", "f'(4) = 1/(2 × 2) = 0,25."], seance=2),
        ex("m3-e10", "Extremums locaux",
           "f(x) = x³ − 3x. Donner son maximum local et son minimum local.",
           [nb("x du maximum", -1), nb("valeur du maximum", 2),
            nb("x du minimum", 1), nb("valeur du minimum", -2)],
           ["f'(x) = 3x² − 3 = 3(x − 1)(x + 1).", "f' > 0, puis < 0 entre −1 et 1, puis > 0.",
            "f(−1) = −1 + 3 = 2 (maximum local), f(1) = 1 − 3 = −2 (minimum local)."], seance=2),
    ]


# ---------------------------------------------------------------- module 4
def _m4():
    u = lambda t: 5 * (1 - exp(-t))
    tau = 22e3 * 47e-6
    return [
        ex("m4-e1", "Charge du condensateur",
           "Avec τ = 1 s, la tension vaut u(t) = 5(1 − e^{−t}). Calculer u(1) et u(3).",
           [nb("u(1)", u(1), unite="V"), nb("u(3)", u(3), unite="V")],
           [f"u(1) = 5(1 − e^{{−1}}) = {tr(u(1))} V, soit {tr(u(1) / 5 * 100, 1)} % de 5 V.",
            f"u(3) = 5(1 − e^{{−3}}) = {tr(u(3))} V : le condensateur est presque chargé."],
           "Calculatrice : touche e^x avec −1, puis −3."),
        ex("m4-e2", "Variations de la charge",
           "Étudier u(t) = 5(1 − e^{−t}) : calculer u'(0), donner son sens de variation et la valeur "
           "dont elle se rapproche.",
           [nb("u'(0)", 5), qcm("u est", ["croissante", "décroissante", "ni l'une ni l'autre"], 0),
            nb("valeur limite", 5, unite="V")],
           ["u'(t) = 5e^{−t} (la dérivée de e^{−t} est −e^{−t}).",
            "u'(t) > 0 : u est croissante. u'(0) = 5.",
            "e^{−t} tend vers 0, donc u(t) se rapproche de 5 V sans l'atteindre."],
           "(e^{kt})' = k e^{kt}."),
        ex("m4-e3", "Calcul avec exp",
           "Simplifier A = (e^{2x} × e^{−x}) / eˣ, puis résoudre e^{2x} = e^{x+3}.",
           [nb("A", 1), nb("x", 3)],
           ["e^{2x} × e^{−x} = e^{2x − x} = eˣ, donc A = eˣ / eˣ = 1.",
            "eᵃ = eᵇ ⇔ a = b : 2x = x + 3, donc x = 3."]),
        ex("m4-e4", "Exposants",
           "Écrire e⁵ × e^{−2} / e sous la forme eᵏ. Donner k.",
           [nb("k", 2)],
           ["e⁵ × e^{−2} = e³.", "e³ / e¹ = e²."], seance=2),
        ex("m4-e5", "Dérivée de e^{kx}",
           "f(x) = 3e^{2x}. Calculer f'(0).",
           [nb("f'(0)", 6)],
           ["f'(x) = 3 × 2e^{2x} = 6e^{2x}.", "f'(0) = 6 × 1 = 6."], seance=2),
        ex("m4-e6", "Minimum de x eˣ",
           "f(x) = x eˣ. Calculer f'(0) puis la valeur minimale de f.",
           [nb("f'(0)", 1), nb("x du minimum", -1), nb("minimum", -exp(-1), tol=0.002)],
           ["f'(x) = eˣ + x eˣ = (1 + x)eˣ. f'(0) = 1.",
            "eˣ > 0, donc f' a le signe de 1 + x : négative avant −1, positive après.",
            f"Minimum f(−1) = −e^{{−1}} = {tr(-exp(-1))}."], seance=2),
        ex("m4-e7", "Équation avec exp et trinôme",
           "Résoudre e^{x²} = e^{4x − 3}.",
           [nb("plus petite solution", 1), nb("plus grande solution", 3)],
           ["x² = 4x − 3 ⇔ x² − 4x + 3 = 0.", "Δ = 4, solutions 1 et 3."], seance=2),
        ex("m4-e8", "Inéquation",
           "Résoudre e^{2x − 1} > 1.",
           [nb("borne", 0.5, tol=1e-6), qcm("solution", ["x > 0,5", "x < 0,5", "x > 1"], 0)],
           ["1 = e⁰ et exp est strictement croissante : 2x − 1 > 0.", "x > 0,5."], seance=2),
        ex("m4-e9", "Décroissance exponentielle",
           "Le signal d'une balise décroît : f(t) = 100e^{−0,2t}. Calculer f(5).",
           [nb("f(5)", 100 * exp(-1), tol=0.01)],
           [f"f(5) = 100e^{{−1}} = {tr(100 * exp(-1))}.",
            "Le signal a perdu environ 63 % de sa valeur."], seance=2),
        ex("m4-e10", "Constante de temps",
           "Avec R = 22 kΩ et C = 47 µF, calculer τ = R × C en secondes.",
           [nb("τ", tau, tol=0.002, unite="s")],
           ["22 kΩ = 22 000 Ω et 47 µF = 0,000 047 F.", f"τ = 22 000 × 0,000 047 = {tr(tau)} s."],
           "k = 10³, µ = 10^{−6}.", seance=2),
    ]


# ---------------------------------------------------------------- module 5
def _m5():
    t_ang = 0.005
    return [
        ex("m5-e1", "Degrés en radians",
           "Convertir 45° et 150° en radians. (Tu peux taper pi/4 ou 0,785.)",
           [nb("45°", pi / 4, tol=t_ang, unite="rad"), nb("150°", 5 * pi / 6, tol=t_ang, unite="rad")],
           ["180° = π rad, donc x° = x × π / 180 rad.",
            "45° = π/4 rad ; 150° = 150π/180 = 5π/6 rad."]),
        ex("m5-e2", "Avancer au cap π/4",
           "Au cap π/4, le robot avance de 2 m. De combien changent x et y ?",
           [nb("Δx", 2 * cos(pi / 4), unite="m"), nb("Δy", 2 * sin(pi / 4), unite="m")],
           ["Δx = d cos θ, Δy = d sin θ.",
            f"cos(π/4) = sin(π/4) = √2/2, donc Δx = Δy = √2 = {tr(sqrt(2))} m."]),
        ex("m5-e3", "Équations trigonométriques",
           "Résoudre sin x = 1/2 puis cos x = −√2/2 sur [0 ; 2π]. Donner les solutions dans l'ordre croissant.",
           [nb("sin : 1ʳᵉ solution", pi / 6, tol=t_ang), nb("sin : 2ᵉ solution", 5 * pi / 6, tol=t_ang),
            nb("cos : 1ʳᵉ solution", 3 * pi / 4, tol=t_ang), nb("cos : 2ᵉ solution", 5 * pi / 4, tol=t_ang)],
           ["sin x = 1/2 : x = π/6 ou x = π − π/6 = 5π/6.",
            "cos x = −√2/2 : x = 3π/4 ou x = 2π − 3π/4 = 5π/4."],
           "Place les points sur le cercle : deux angles ont le même sinus (symétrie par l'axe vertical)."),
        ex("m5-e4", "Périodicité",
           "Calculer sin(13π/6).",
           [nb("sin(13π/6)", 0.5, tol=1e-6)],
           ["13π/6 = 12π/6 + π/6 = 2π + π/6.", "sin est 2π-périodique : sin(13π/6) = sin(π/6) = 1/2."]),
        ex("m5-e5", "Signal sinusoïdal",
           "s(t) = 2,5 + 2,5 sin(2π × 50 × t). Donner la période, la valeur minimale et la valeur maximale.",
           [nb("T", 0.02, tol=1e-6, unite="s"), nb("minimum", 0, unite="V"), nb("maximum", 5, unite="V")],
           ["Fréquence 50 Hz, donc T = 1/50 = 0,02 s.",
            "sin varie entre −1 et 1 : s varie entre 2,5 − 2,5 = 0 et 2,5 + 2,5 = 5 V."]),
        ex("m5-e6", "Valeurs remarquables",
           "Calculer cos(2π/3) et sin(−π/4).",
           [nb("cos(2π/3)", -0.5, tol=1e-6), nb("sin(−π/4)", -sqrt(2) / 2, tol=0.002)],
           ["2π/3 = π − π/3 : cos(2π/3) = −cos(π/3) = −1/2.",
            f"sin est impaire : sin(−π/4) = −sin(π/4) = −√2/2 = {tr(-sqrt(2) / 2)}."], seance=2),
        ex("m5-e7", "Radians en degrés",
           "Convertir 3π/2 rad en degrés.",
           [nb("angle", 270, unite="°")],
           ["π rad = 180°, donc 3π/2 rad = 3 × 180 / 2 = 270°."], seance=2),
        ex("m5-e8", "Avancer au cap π/3",
           "Au cap π/3, le robot avance de 4 m. Calculer Δx et Δy.",
           [nb("Δx", 4 * cos(pi / 3), tol=1e-6, unite="m"), nb("Δy", 4 * sin(pi / 3), unite="m")],
           ["cos(π/3) = 1/2, sin(π/3) = √3/2.",
            f"Δx = 4 × 1/2 = 2 m ; Δy = 4 × √3/2 = 2√3 = {tr(2 * sqrt(3))} m."], seance=2),
        ex("m5-e9", "Cosinus nul",
           "Résoudre cos x = 0 sur [0 ; 2π[.",
           [nb("1ʳᵉ solution", pi / 2, tol=t_ang), nb("2ᵉ solution", 3 * pi / 2, tol=t_ang)],
           ["Le cosinus est l'abscisse du point du cercle : nulle en haut et en bas.",
            "x = π/2 ou x = 3π/2."], seance=2),
        ex("m5-e10", "Parité",
           "Pour tout réel x, cos(−x) = cos x et sin(−x) = −sin x. Que peut-on en dire ?",
           [qcm("conclusion", ["cos est paire, sin est impaire", "cos est impaire, sin est paire",
                               "les deux sont paires"], 0)],
           ["f paire : f(−x) = f(x), courbe symétrique par rapport à l'axe des ordonnées.",
            "f impaire : f(−x) = −f(x), courbe symétrique par rapport à l'origine."], seance=2),
        ex("m5-e11", "Du cosinus au sinus",
           "x est dans [0 ; π/2] et cos x = 0,6. Calculer sin x.",
           [nb("sin x", 0.8, tol=1e-6)],
           ["cos²x + sin²x = 1, donc sin²x = 1 − 0,36 = 0,64.",
            "x est dans [0 ; π/2] : sin x ≥ 0, donc sin x = 0,8."], seance=2),
    ]


# ---------------------------------------------------------------- module 6
def _m6():
    ang = math.degrees(math.acos(4 / 5))
    bc = sqrt(9 + 16 - 2 * 3 * 4 * cos(pi / 3))
    angA = math.degrees(math.acos(1 / 7))
    return [
        ex("m6-e1", "Angle vers la cible",
           "Le robot est en A(1 ; 2), sa cible est B(5 ; 5) et son cap est u(1 ; 0). "
           "Calculer les coordonnées de AB, sa norme, puis l'angle entre u et AB en degrés.",
           [nb("x de AB", 4), nb("y de AB", 3), nb("‖AB‖", 5), nb("angle", ang, unite="°")],
           ["AB(5 − 1 ; 5 − 2) = (4 ; 3), ‖AB‖ = √(16 + 9) = 5.",
            "u · AB = 1 × 4 + 0 × 3 = 4 = ‖u‖ × ‖AB‖ × cos θ = 5 cos θ.",
            f"cos θ = 0,8, θ = {tr(ang)}°."],
           "Calculatrice en degrés pour arccos, ou convertis ensuite."),
        ex("m6-e2", "Distance entre deux balises",
           "Deux balises sont vues à 3 m et 4 m, avec 60° entre les deux directions. "
           "Calculer BC², puis la distance BC entre les balises.",
           [nb("BC²", 13, tol=1e-6), nb("BC", bc, unite="m")],
           ["Al-Kashi : BC² = AB² + AC² − 2 × AB × AC × cos Â.",
            "BC² = 9 + 16 − 2 × 3 × 4 × 0,5 = 13.", f"BC = √13 = {tr(bc)} m."]),
        ex("m6-e3", "Orthogonalité",
           "Calculer u · v pour u(2 ; −1) et v(1 ; 2). Les vecteurs sont-ils orthogonaux ?",
           [nb("u · v", 0), qcm("orthogonaux ?", ["oui", "non"], 0)],
           ["u · v = xx' + yy' = 2 × 1 + (−1) × 2 = 0.", "Produit scalaire nul : orthogonaux."]),
        ex("m6-e4", "Avec les normes et l'angle",
           "Deux vecteurs de normes 3 et 4 forment un angle de 60°. Calculer leur produit scalaire.",
           [nb("produit scalaire", 6, tol=1e-6)],
           ["u · v = ‖u‖ × ‖v‖ × cos θ = 3 × 4 × 1/2 = 6."]),
        ex("m6-e5", "Avec les coordonnées",
           "Calculer u · v pour u(3 ; −2) et v(4 ; 5).",
           [nb("u · v", 2)], ["3 × 4 + (−2) × 5 = 12 − 10 = 2."], seance=2),
        ex("m6-e6", "Colinéarité",
           "Pour quelle valeur de k les vecteurs u(2 ; 3) et v(6 ; k) sont-ils colinéaires ?",
           [nb("k", 9)],
           ["Colinéaires ⇔ xy' − yx' = 0 : 2k − 3 × 6 = 0.", "k = 9 (et v = 3u)."], seance=2),
        ex("m6-e7", "Al-Kashi pour un angle",
           "Un triangle a pour côtés AB = 5, AC = 7 et BC = 8. Calculer cos Â puis Â en degrés.",
           [nb("cos Â", 1 / 7, tol=0.002), nb("Â", angA, unite="°")],
           ["64 = 25 + 49 − 2 × 5 × 7 × cos Â, donc 70 cos Â = 10.",
            f"cos Â = 1/7 = {tr(1 / 7)}, Â = {tr(angA)}°."], seance=2),
        ex("m6-e8", "Produit scalaire dans un repère",
           "A(0 ; 0), B(3 ; 1), C(1 ; 4). Calculer AB · AC.",
           [nb("AB · AC", 7)], ["AB(3 ; 1), AC(1 ; 4).", "AB · AC = 3 × 1 + 1 × 4 = 7."], seance=2),
        ex("m6-e9", "Norme d'une somme",
           "‖u‖ = 3, ‖v‖ = 4 et u · v = 6. Calculer ‖u + v‖².",
           [nb("‖u + v‖²", 37)],
           ["‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖².", "9 + 12 + 16 = 37."], seance=2),
        ex("m6-e10", "Trouver m",
           "Pour quelle valeur de m les vecteurs (m ; 2) et (3 ; −6) sont-ils orthogonaux ?",
           [nb("m", 4)], ["3m + 2 × (−6) = 0, donc 3m = 12 et m = 4."], seance=2),
    ]


# ---------------------------------------------------------------- module 7
def _m7():
    return [
        ex("m7-e1", "Le point est-il dans la zone ?",
           "Le robot est en R(2 ; 1), avec une portée de 3 m. Sa zone a pour équation "
           "(x − 2)² + (y − 1)² = 9. Pour P(4 ; 3), calculer (x − 2)² + (y − 1)² et conclure.",
           [nb("(x − 2)² + (y − 1)²", 8), qcm("P est", ["dans la zone", "sur le bord", "hors de la zone"], 0)],
           ["(4 − 2)² + (3 − 1)² = 4 + 4 = 8.", "8 < 9 = 3² : P est dans le disque."]),
        ex("m7-e2", "Le mur",
           "Le mur a pour équation 3x + 4y − 20 = 0. Calculer 3x + 4y pour le point (4 ; 2), "
           "puis donner un vecteur normal n(a ; b).",
           [nb("3 × 4 + 4 × 2", 20), nb("a", 3), nb("b", 4)],
           ["3 × 4 + 4 × 2 = 20 : le point est sur le mur.",
            "Pour ax + by + c = 0, le vecteur n(a ; b) est normal : n(3 ; 4)."],
           "Donne le vecteur normal lu directement dans l'équation."),
        ex("m7-e3", "Projeté du robot sur le mur",
           "On cherche H = R + t·n, avec R(2 ; 1) et n(3 ; 4), sur le mur 3x + 4y − 20 = 0. "
           "Calculer t, les coordonnées de H, puis RH. Le mur est-il détecté (portée 3 m) ?",
           [nb("t", 0.4, tol=1e-6), nb("x de H", 3.2, tol=1e-6), nb("y de H", 2.6, tol=1e-6),
            nb("RH", 2, tol=1e-6, unite="m"), qcm("détecté ?", ["oui", "non"], 0)],
           ["H(2 + 3t ; 1 + 4t) sur le mur : 3(2 + 3t) + 4(1 + 4t) = 20, donc 10 + 25t = 20 et t = 0,4.",
            "H(3,2 ; 2,6).", "RH = t × ‖n‖ = 0,4 × 5 = 2 m < 3 m : détecté."]),
        ex("m7-e4", "Droite par un vecteur normal",
           "La droite passe par A(1 ; 2) et a pour vecteur normal (2 ; −1). "
           "Son équation est 2x − y + c = 0 : trouver c.",
           [nb("c", 0)], ["2 × 1 − 2 + c = 0, donc c = 0.", "Équation : 2x − y = 0."]),
        ex("m7-e5", "Sommet de la parabole",
           "Donner le sommet de la parabole y = −5x² + 6x + 1.",
           [nb("x du sommet", 0.6, tol=1e-6), nb("y du sommet", 2.8, tol=1e-6)],
           ["x = −b/(2a) = 0,6, y = −5 × 0,36 + 3,6 + 1 = 2,8.",
            "C'est la trajectoire de la balle du module 2."]),
        ex("m7-e6", "Centre et rayon",
           "Trouver le centre et le rayon du cercle x² + y² − 4x + 6y − 3 = 0.",
           [nb("x du centre", 2), nb("y du centre", -3), nb("rayon", 4)],
           ["x² − 4x = (x − 2)² − 4 et y² + 6y = (y + 3)² − 9.",
            "(x − 2)² + (y + 3)² = 3 + 4 + 9 = 16 : centre (2 ; −3), rayon 4."],
           "Forme canonique en x, puis en y.", seance=2),
        ex("m7-e7", "Droite par un vecteur directeur",
           "La droite passe par (1 ; 1) et a pour vecteur directeur (2 ; 5). "
           "Son équation s'écrit 5x − 2y + c = 0 : trouver c.",
           [nb("c", -3)],
           ["Un vecteur normal est (5 ; −2), orthogonal à (2 ; 5).", "5 − 2 + c = 0, donc c = −3."],
           seance=2),
        ex("m7-e8", "Distance à l'origine",
           "Calculer la distance du point O(0 ; 0) au mur 3x + 4y − 20 = 0.",
           [nb("distance", 4)],
           ["d = |ax + by + c| / √(a² + b²) = |−20| / 5 = 4."], seance=2),
        ex("m7-e9", "Sur le bord",
           "Le point Q(5 ; 1) est-il dans la zone (x − 2)² + (y − 1)² ≤ 9 ?",
           [qcm("Q est", ["dans la zone", "sur le bord", "hors de la zone"], 1)],
           ["(5 − 2)² + 0² = 9 = 3² : Q est exactement sur le cercle."], seance=2),
        ex("m7-e10", "Pied du mur",
           "Où le mur 3x + 4y − 20 = 0 coupe-t-il l'axe des abscisses ?",
           [nb("x", 20 / 3, tol=0.005)],
           [f"y = 0 : 3x = 20, x = 20/3 = {tr(20 / 3)}."], seance=2),
    ]


# ---------------------------------------------------------------- module 8
def _m8():
    po, pdo, pdn = 0.1, 0.95, 0.08
    pd = po * pdo + (1 - po) * pdn
    return [
        ex("m8-e1", "L'arbre pondéré",
           "Obstacle O avec P(O) = 0,1. Le capteur détecte (D) avec P_{O}(D) = 0,95, et donne une "
           "fausse alarme avec P_{Ō}(D) = 0,08. Calculer P(O ∩ D) et P(Ō ∩ D).",
           [nb("P(O ∩ D)", po * pdo, tol=1e-4), nb("P(Ō ∩ D)", (1 - po) * pdn, tol=1e-4)],
           ["Premier niveau : O (0,1) et Ō (0,9).", "Second niveau : D sachant O (0,95), D sachant Ō (0,08).",
            "P(O ∩ D) = 0,1 × 0,95 = 0,095 ; P(Ō ∩ D) = 0,9 × 0,08 = 0,072."],
           "On multiplie le long d'une branche."),
        ex("m8-e2", "Probabilités totales",
           "Avec le même arbre, calculer P(D).",
           [nb("P(D)", pd, tol=1e-4)],
           ["O et Ō forment une partition : P(D) = P(O ∩ D) + P(Ō ∩ D).", "0,095 + 0,072 = 0,167."]),
        ex("m8-e3", "Vrai obstacle quand ça sonne ?",
           "Le capteur déclenche. Quelle est la probabilité qu'il y ait vraiment un obstacle ?",
           [nb("P_{D}(O)", po * pdo / pd, tol=0.005),
            qcm("commentaire", ["le capteur est fiable à 95 %, donc l'alarme aussi",
                                "les obstacles sont rares : beaucoup d'alarmes sont fausses",
                                "le calcul est faux, c'est 0,95"], 1)],
           [f"P_{{D}}(O) = P(O ∩ D) / P(D) = 0,095 / 0,167 = {tr(po * pdo / pd)}.",
            "Environ une alarme sur deux est fausse : il y a 9 fois plus de situations sans obstacle."]),
        ex("m8-e4", "Au moins une fausse alarme",
           "Sans obstacle, on fait 4 mesures indépendantes. Probabilité d'au moins une fausse alarme ?",
           [nb("probabilité", 1 - 0.92 ** 4, tol=0.004)],
           ["Contraire : aucune fausse alarme, probabilité 0,92⁴.",
            f"1 − 0,92⁴ = {tr(1 - 0.92 ** 4)}."],
           "« Au moins une » : passe par l'événement contraire."),
        ex("m8-e5", "Deux capteurs",
           "Deux capteurs indépendants, sans obstacle : probabilité qu'ils donnent tous les deux une fausse alarme ?",
           [nb("probabilité", 0.08 ** 2, tol=1e-5)],
           ["Indépendance : P(A ∩ B) = P(A) × P(B) = 0,08 × 0,08 = 0,0064."]),
        ex("m8-e6", "Le capteur se tait",
           "Calculer P(D̄), puis la probabilité d'un obstacle quand le capteur ne déclenche pas.",
           [nb("P(D̄)", 1 - pd, tol=1e-4), nb("P_{D̄}(O)", po * (1 - pdo) / (1 - pd), tol=3e-4)],
           ["P(D̄) = 1 − 0,167 = 0,833.",
            f"P_{{D̄}}(O) = 0,1 × 0,05 / 0,833 = {tr(po * (1 - pdo) / (1 - pd), 4)} : le silence est rassurant."],
           seance=2),
        ex("m8-e7", "Indépendance",
           "P(A) = 0,3, P(B) = 0,5 et P(A ∩ B) = 0,15. A et B sont-ils indépendants ?",
           [qcm("indépendants ?", ["oui", "non"], 0)],
           ["P(A) × P(B) = 0,15 = P(A ∩ B) : indépendants."], seance=2),
        ex("m8-e8", "Probabilité conditionnelle",
           "P(A ∩ B) = 0,12 et P(B) = 0,4. Calculer P_{B}(A).",
           [nb("P_{B}(A)", 0.3, tol=1e-6)], ["P_{B}(A) = 0,12 / 0,4 = 0,3."], seance=2),
        ex("m8-e9", "Trois mesures",
           "Chaque mesure est juste avec la probabilité 0,95, indépendamment. "
           "Probabilité que exactement 2 mesures sur 3 soient justes ?",
           [nb("probabilité", comb(3, 2) * 0.95 ** 2 * 0.05, tol=0.001)],
           ["Trois chemins de l'arbre : JJF, JFJ, FJJ.",
            f"3 × 0,95² × 0,05 = {tr(3 * 0.95 ** 2 * 0.05, 4)}."], seance=2),
    ]


# ---------------------------------------------------------------- module 9
def _m9():
    e = 0 * 0.6 + 2 * 0.3 + 5 * 0.1
    e2 = 4 * 0.3 + 25 * 0.1
    v = e2 - e ** 2
    return [
        ex("m9-e1", "Une loi valide",
           "Le détour X vaut 0 s (probabilité 0,6), 2 s (0,3) ou 5 s (0,1). Calculer la somme des probabilités.",
           [nb("somme", 1, tol=1e-6)], ["0,6 + 0,3 + 0,1 = 1 : c'est bien une loi de probabilité."]),
        ex("m9-e2", "Espérance",
           "Calculer E(X) pour la même loi.",
           [nb("E(X)", e, tol=1e-6, unite="s")],
           ["E(X) = Σ xᵢ pᵢ = 0 × 0,6 + 2 × 0,3 + 5 × 0,1 = 1,1 s.",
            "En moyenne, sur beaucoup de trajets, le détour dure 1,1 s."]),
        ex("m9-e3", "Variance et écart type",
           "Calculer E(X²), V(X) avec la formule de König-Huygens, puis σ(X).",
           [nb("E(X²)", e2, tol=1e-6), nb("V(X)", v, tol=1e-4), nb("σ(X)", sqrt(v), unite="s")],
           ["E(X²) = 0² × 0,6 + 2² × 0,3 + 5² × 0,1 = 1,2 + 2,5 = 3,7.",
            "V(X) = E(X²) − E(X)² = 3,7 − 1,21 = 2,49.", f"σ(X) = √2,49 = {tr(sqrt(v))} s."]),
        ex("m9-e4", "Durée du trajet",
           "Le trajet dure Y = 10 + 3X. Calculer E(Y) et V(Y).",
           [nb("E(Y)", 10 + 3 * e, tol=1e-6, unite="s"), nb("V(Y)", 9 * v, tol=1e-4)],
           ["E(aX + b) = aE(X) + b : E(Y) = 10 + 3 × 1,1 = 13,3 s.",
            "V(aX + b) = a² V(X) : V(Y) = 9 × 2,49 = 22,41."]),
        ex("m9-e5", "Jeu de dé",
           "On lance un dé équilibré : on gagne 6 points sur un 6 et on perd 1 point sinon. Calculer E(X).",
           [nb("E(X)", 1 / 6, tol=0.002)],
           ["E(X) = 6 × 1/6 + (−1) × 5/6 = 1/6.", f"1/6 = {tr(1 / 6)} : le jeu est favorable."], seance=2),
        ex("m9-e6", "Probabilité manquante",
           "X prend les valeurs 1, 2 et 3 avec les probabilités 0,2, p et 0,5. Trouver p puis E(X).",
           [nb("p", 0.3, tol=1e-6), nb("E(X)", 1 * 0.2 + 2 * 0.3 + 3 * 0.5, tol=1e-6)],
           ["0,2 + p + 0,5 = 1, donc p = 0,3.", "E(X) = 0,2 + 0,6 + 1,5 = 2,3."], seance=2),
        ex("m9-e7", "Linéarité",
           "E(X) = 4 et V(X) = 1,5. Calculer E(2X − 3) et V(2X − 3).",
           [nb("E(2X − 3)", 5), nb("V(2X − 3)", 6, tol=1e-6)],
           ["E(2X − 3) = 2 × 4 − 3 = 5.", "V(2X − 3) = 2² × 1,5 = 6 : la constante ne change pas la dispersion."],
           seance=2),
        ex("m9-e8", "Jeu équitable",
           "X vaut a avec la probabilité 0,25 et −2 avec la probabilité 0,75. Pour quel a le jeu est-il équitable (E(X) = 0) ?",
           [nb("a", 6, tol=1e-6)], ["0,25a − 1,5 = 0, donc a = 6."], seance=2),
        ex("m9-e9", "Probabilité d'un événement",
           "Avec la loi du détour (0 : 0,6 ; 2 : 0,3 ; 5 : 0,1), calculer P(X ≥ 2).",
           [nb("P(X ≥ 2)", 0.4, tol=1e-6)], ["P(X = 2) + P(X = 5) = 0,3 + 0,1 = 0,4."], seance=2),
    ]


# ---------------------------------------------------------------- module 10
def _m10():
    v307 = 5 * 307 / 1023
    f2 = 4 * exp(-2)
    return [
        ex("m10-e1", "Capteur (module 0)",
           "Le capteur renvoie n = 307. Avec V = 5n/1023 et d = 40V − 20, calculer d.",
           [nb("d", 40 * v307 - 20, tol=0.05, unite="cm")],
           [f"V = 1535/1023 = {tr(v307)} V.", f"d = 40V − 20 = {tr(40 * v307 - 20)} cm."]),
        ex("m10-e2", "Batterie (module 1)",
           "Modèle B : vₙ = 100 × 0,98ⁿ. Charge restante au cycle 30 ?",
           [nb("v_{30}", 100 * 0.98 ** 30, tol=0.02, unite="%")],
           [f"100 × 0,98^{{30}} = {tr(100 * 0.98 ** 30)} %."]),
        ex("m10-e3", "Freinage (module 2)",
           "d(v) = 0,1v + 0,5v². L'obstacle est à 4,8 m : quelle vitesse maximale ?",
           [nb("v max", 3, tol=1e-6, unite="m/s")],
           ["0,5v² + 0,1v − 4,8 ≤ 0 : Δ = 0,01 + 9,6 = 9,61 = 3,1².",
            "Racine positive : (−0,1 + 3,1)/1 = 3 m/s."]),
        ex("m10-e4", "Exp et dérivée (modules 3 et 4)",
           "f(t) = t² e^{−t} pour t ≥ 0. Calculer f'(t), puis la valeur maximale de f.",
           [nb("t du maximum", 2), nb("maximum", f2, tol=0.002)],
           ["f'(t) = 2t e^{−t} − t² e^{−t} = t(2 − t)e^{−t}.",
            "f' > 0 sur ]0 ; 2[, f' < 0 après 2.", f"f(2) = 4e^{{−2}} = {tr(f2)}."]),
        ex("m10-e5", "Cap vers la cible (modules 5 et 6)",
           "Le robot en O(0 ; 0), cap u(1 ; 0), vise B(6 ; 8). Distance OB et angle de rotation en degrés ?",
           [nb("OB", 10), nb("angle", math.degrees(math.acos(0.6)), unite="°")],
           ["OB = √(36 + 64) = 10.", f"cos θ = 6/10 = 0,6, θ = {tr(math.degrees(math.acos(0.6)))}°."]),
        ex("m10-e6", "Mur (module 7)",
           "Robot en (1 ; 1), portée 2 m, mur x + y − 5 = 0. Distance au mur, et détection ?",
           [nb("distance", 3 / sqrt(2), tol=0.005, unite="m"), qcm("détecté ?", ["oui", "non"], 1)],
           [f"d = |1 + 1 − 5| / √2 = 3/√2 = {tr(3 / sqrt(2))} m.", "Plus de 2 m : pas encore détecté."]),
        ex("m10-e7", "Deux capteurs (module 8)",
           "Deux capteurs indépendants détectent chacun un vrai obstacle avec la probabilité 0,95. "
           "Probabilité qu'au moins un des deux le détecte ?",
           [nb("probabilité", 1 - 0.05 ** 2, tol=1e-4)], ["1 − 0,05² = 1 − 0,0025 = 0,9975."]),
        ex("m10-e8", "Durée moyenne (module 9)",
           "Chaque trajet a un détour d'espérance 1,1 s et dure 10 + 3X. Durée moyenne de 20 trajets ?",
           [nb("durée totale", 20 * 13.3, tol=1e-6, unite="s")],
           ["E(Y) = 13,3 s par trajet, et l'espérance d'une somme est la somme des espérances.",
            "20 × 13,3 = 266 s."]),
    ]


MODULES = [
    {"n": 0, "titre": "Fondations, du capteur à Python", "robot": "Lire un capteur : valeur numérique, tension, distance",
     "chapitres": "Pourcentages, coefficient multiplicateur, calcul littéral, fonctions affines, lecture graphique, Python",
     "duree": "2 jours (phase 1)", "exercices": _m0(),
     "fiche": ["Évolution de t % : coefficient multiplicateur c = 1 + t/100 (t < 0 pour une baisse).",
               "Taux d'évolution : (V_{finale} − V_{initiale}) / V_{initiale}.",
               "Évolutions successives : on multiplie les coefficients. Réciproque : 1/c.",
               "Fonction affine f(x) = ax + b : a = (f(x₂) − f(x₁)) / (x₂ − x₁), puis b avec un point.",
               "(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².",
               "Capteur : V = 5n/1023, d = 40V − 20. Loi d'Ohm : U = R × I."],
     "code": ["can_vers_volts(n), volts_vers_distance(v), moyenne(liste)",
              "Une liste de 10 mesures bruitées : moyenne, minimum, maximum",
              "Graphique de d en fonction de n avec matplotlib",
              "Wokwi : un potentiomètre sur une entrée analogique, comparer n et V"],
     "reussite": "Retrouver une fonction affine par deux points, passer d'un pourcentage à un coefficient multiplicateur sans aide."},
    {"n": 1, "titre": "Suites, la batterie du robot", "robot": "Décharge de la batterie",
     "chapitres": "Suites arithmétiques et géométriques, terme général, variations, sommes, limite, seuil",
     "duree": "4 jours (phase 1)", "exercices": _m1(),
     "fiche": ["Arithmétique : u_{n+1} = uₙ + r ; uₙ = u₀ + nr ; uₙ = uₚ + (n − p)r.",
               "Géométrique : u_{n+1} = q uₙ ; uₙ = u₀ qⁿ.",
               "1 + 2 + … + n = n(n + 1)/2. Somme arithmétique : nombre de termes × (premier + dernier)/2.",
               "1 + q + … + qⁿ = (1 − q^{n+1}) / (1 − q) pour q ≠ 1.",
               "Variations : r > 0 croissante ; avec u₀ > 0, q > 1 croissante, 0 < q < 1 décroissante.",
               "Si 0 < q < 1, qⁿ tend vers 0. Seuil : boucle « tant que » sur la condition contraire."],
     "code": ["Boucle for : les 100 premiers termes des deux modèles",
              "Boucle while : premier rang sous 20 %",
              "Graphique des deux suites sur le même repère",
              "Test : somme par boucle comparée à n(n + 1)"],
     "reussite": "Reconnaître une suite arithmétique ou géométrique, écrire son terme général, utiliser un algorithme de seuil."},
    {"n": 2, "titre": "Second degré, freinage et trajectoire", "robot": "Distance de freinage, lancer d'une balle",
     "chapitres": "Formes développée, canonique et factorisée, discriminant, racines, signe, sommet",
     "duree": "5 jours (phase 1)", "exercices": _m2(),
     "fiche": ["Δ = b² − 4ac.",
               "Δ > 0 : x = (−b ± √Δ)/(2a) ; Δ = 0 : x = −b/(2a) ; Δ < 0 : pas de racine réelle.",
               "Forme canonique a(x − α)² + β avec α = −b/(2a) et β = f(α). Sommet S(α ; β).",
               "Forme factorisée a(x − x₁)(x − x₂).",
               "Signe : celui de a à l'extérieur des racines, le contraire entre elles.",
               "Inégalité stricte : bornes exclues ; large : bornes comprises."],
     "code": ["racines(a, b, c) avec les trois cas Δ < 0, Δ = 0, Δ > 0",
              "Balayage pour la vitesse maximale, comparé au calcul",
              "Courbe de h(t) avec son sommet marqué"],
     "reussite": "Passer d'une forme à l'autre, résoudre équation et inéquation du second degré sans aide."},
    {"n": 3, "titre": "Dérivation, vitesse et optimisation", "robot": "Vitesse et consommation minimale",
     "chapitres": "Taux de variation, nombre dérivé, tangente, dérivées usuelles, variations, extremums",
     "duree": "1 semaine", "exercices": _m3(),
     "fiche": ["Taux de variation entre a et a + h : (f(a + h) − f(a))/h ; nombre dérivé : sa limite quand h → 0.",
               "Tangente en a : y = f'(a)(x − a) + f(a).",
               "(xⁿ)' = n xⁿ⁻¹ ; (1/x)' = −1/x² ; (√x)' = 1/(2√x).",
               "(u + v)' = u' + v' ; (ku)' = ku' ; (uv)' = u'v + uv' ; (u/v)' = (u'v − uv')/v².",
               "f' > 0 sur un intervalle : f croissante ; f' < 0 : décroissante.",
               "Extremum local en a si f' s'annule en changeant de signe."],
     "code": ["Taux d'accroissement avec h = 0,001, comparé à la dérivée exacte",
              "Balayage de v entre 0,5 et 5 pour le minimum de E",
              "Courbe de x avec sa tangente en t = 2"],
     "reussite": "Dériver, dresser un tableau de variations, conduire une optimisation de bout en bout."},
    {"n": 4, "titre": "Exponentielle, charge d'un condensateur", "robot": "Charge d'un condensateur",
     "chapitres": "exp définie par f' = f et f(0) = 1, propriétés, nombre e, variations",
     "duree": "1 semaine", "exercices": _m4(),
     "fiche": ["exp' = exp, exp(0) = 1, eˣ > 0 pour tout x. e = e¹ = 2,718…",
               "e^{a+b} = eᵃ eᵇ ; e^{−a} = 1/eᵃ ; e^{a−b} = eᵃ/eᵇ ; (eᵃ)ⁿ = e^{na}.",
               "eᵃ = eᵇ ⇔ a = b ; eᵃ < eᵇ ⇔ a < b.",
               "(e^{kx})' = k e^{kx} ; (e^{ax+b})' = a e^{ax+b}.",
               "e^{−kt} (k > 0) décroît vers 0 ; a(1 − e^{−kt}) croît vers a.",
               "Circuit RC : τ = R × C ; u(τ) = 63 % de la tension finale."],
     "code": ["Tracé de u(t) pour t de 0 à 5 s avec math.exp",
              "Balayage au pas de 0,01 : premier instant où u dépasse 4,5 V",
              "Tinkercad : circuit RC, relever u à t = 1 s"],
     "reussite": "Appliquer les propriétés de exp, étudier une fonction a(1 − e^{−kt})."},
    {"n": 5, "titre": "Trigonométrie, cap et signal", "robot": "Cap du robot, signal sinusoïdal",
     "chapitres": "Cercle trigonométrique, radian, cosinus et sinus, valeurs remarquables, périodicité",
     "duree": "1 semaine", "exercices": _m5(),
     "fiche": ["π rad = 180° : x° = xπ/180 rad.",
               "cos 0 = 1 ; cos(π/6) = √3/2 ; cos(π/4) = √2/2 ; cos(π/3) = 1/2 ; cos(π/2) = 0.",
               "sin 0 = 0 ; sin(π/6) = 1/2 ; sin(π/4) = √2/2 ; sin(π/3) = √3/2 ; sin(π/2) = 1.",
               "cos²x + sin²x = 1. cos(−x) = cos x (paire), sin(−x) = −sin x (impaire).",
               "Période 2π : cos(x + 2π) = cos x. cos(π − x) = −cos x, sin(π − x) = sin x.",
               "Déplacement au cap θ : Δx = d cos θ, Δy = d sin θ. Signal de fréquence f : T = 1/f."],
     "code": ["avancer(position, cap, d)",
              "Parcours carré : caps 0, π/2, π, 3π/2 avec d = 1, retour au départ",
              "Tracé de s(t) sur 0,06 s, lecture de la période"],
     "reussite": "Placer les valeurs remarquables sur le cercle, résoudre une équation trigonométrique simple."},
    {"n": 6, "titre": "Vecteurs et produit scalaire", "robot": "Direction vers une cible, triangulation",
     "chapitres": "Colinéarité, produit scalaire (normes et angle, coordonnées), orthogonalité, Al-Kashi",
     "duree": "1 semaine", "exercices": _m6(),
     "fiche": ["AB(x_{B} − x_{A} ; y_{B} − y_{A}) ; ‖u‖ = √(x² + y²).",
               "u · v = xx' + yy' = ‖u‖ ‖v‖ cos θ.",
               "u ⊥ v ⇔ u · v = 0. Colinéaires ⇔ xy' − yx' = 0.",
               "‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖².",
               "Al-Kashi : a² = b² + c² − 2bc cos Â."],
     "code": ["produit_scalaire, norme et angle (avec math.acos)",
              "Le robot calcule l'angle vers sa cible et se tourne d'autant",
              "Test d'Al-Kashi contre la distance calculée directement"],
     "reussite": "Calculer un produit scalaire de plusieurs façons, s'en servir pour un angle ou une orthogonalité."},
    {"n": 7, "titre": "Géométrie repérée, zone de détection", "robot": "Zone de détection, mur",
     "chapitres": "Vecteur normal, équation cartésienne, projection orthogonale, cercle, parabole",
     "duree": "1 semaine", "exercices": _m7(),
     "fiche": ["Droite ax + by + c = 0 : vecteur normal n(a ; b), vecteur directeur (−b ; a).",
               "Cercle de centre (x₀ ; y₀) et de rayon r : (x − x₀)² + (y − y₀)² = r².",
               "Point dans le disque : (x − x₀)² + (y − y₀)² < r².",
               "Distance d'un point à une droite : |ax + by + c| / √(a² + b²).",
               "Projeté H de R : H = R + t·n, t trouvé en écrivant que H est sur la droite.",
               "Parabole y = ax² + bx + c : sommet d'abscisse −b/(2a)."],
     "code": ["dans_zone(P, centre, rayon)",
              "distance_point_droite(P, a, b, c), qui renvoie 2 pour R et le mur",
              "Le robot avance et affiche l'instant où il détecte le mur"],
     "reussite": "Écrire l'équation d'un cercle et d'une droite par un vecteur normal, savoir si un point est dans une zone."},
    {"n": 8, "titre": "Probabilités conditionnelles, fiabilité", "robot": "Fiabilité des capteurs",
     "chapitres": "Probabilité conditionnelle, arbres, probabilités totales, indépendance, répétition",
     "duree": "1 semaine", "exercices": _m8(),
     "fiche": ["P_{A}(B) = P(A ∩ B) / P(A).",
               "Arbre : on multiplie le long d'une branche, on additionne les branches qui mènent au même événement.",
               "Probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B).",
               "« À l'envers » : P_{B}(A) = P(A ∩ B) / P(B).",
               "A et B indépendants ⇔ P(A ∩ B) = P(A) × P(B).",
               "« Au moins un » : 1 − P(aucun)."],
     "code": ["Simulation de 100 000 situations avec random",
              "Fréquence de « vrai obstacle quand le capteur déclenche », comparée à 0,57",
              "Simulation de 4 mesures successives"],
     "reussite": "Construire un arbre, appliquer les probabilités totales, calculer une probabilité conditionnelle à l'envers."},
    {"n": 9, "titre": "Variables aléatoires, durée de trajet", "robot": "Durée de trajet aléatoire",
     "chapitres": "Loi, espérance, variance, écart type, linéarité, König-Huygens, simulation",
     "duree": "1 semaine", "exercices": _m9(),
     "fiche": ["Loi : les pᵢ sont positives et leur somme vaut 1.",
               "E(X) = Σ xᵢ pᵢ.",
               "V(X) = E(X²) − E(X)² (König-Huygens) ; σ(X) = √V(X).",
               "E(aX + b) = aE(X) + b ; V(aX + b) = a² V(X).",
               "Sur beaucoup de simulations, la moyenne observée se rapproche de E(X)."],
     "code": ["Simulation de 10 000 trajets avec random.choices",
              "Moyenne et écart type observés, comparés à 1,1 et 1,577…",
              "Effet de la taille de l'échantillon : 100, 1 000 puis 10 000 trajets"],
     "reussite": "Calculer espérance, variance et écart type à partir d'un tableau de loi."},
    {"n": 10, "titre": "Synthèse, robot complet", "robot": "Robot complet, sujets chronométrés",
     "chapitres": "Tous les chapitres, sujets d'entraînement",
     "duree": "2 semaines", "exercices": _m10(),
     "fiche": ["Relire les fiches des modules 0 à 9 et le cahier d'erreurs.",
               "Sujet chronométré : lire tout le sujet, commencer par ce qu'on sait faire.",
               "Sujets de l'épreuve anticipée : à récupérer sur Éduscol, format à vérifier."],
     "code": ["Un programme qui anime le robot sur une carte 2D avec toutes les fonctions",
              "Une page de bilan : chaque fonction reliée à son chapitre",
              "Trois sujets chronométrés corrigés, avec cahier d'erreurs"],
     "reussite": "Livrer le robot complet et corriger trois sujets chronométrés."},
]

SUIVI = [
    ("phase1", "Phase 1 terminée : modules 0 à 2 et sujet chronométré"),
    ("bacblanc", "Bac blanc passé, bilan des erreurs fait"),
    ("m3", "Module 3 validé"), ("mc1", "Mini-contrôle 1 (modules 0 à 3)"),
    ("m4", "Module 4 validé"), ("m5", "Module 5 validé"), ("m6", "Module 6 validé"), ("m7", "Module 7 validé"),
    ("mc2", "Mini-contrôle 2 (modules 4 à 7)"),
    ("m8", "Module 8 validé"), ("m9", "Module 9 validé"),
    ("mc3", "Mini-contrôle 3 (modules 8 et 9, puis révision des trois premiers modules)"),
    ("m10", "Module 10 : robot complet livré"), ("sujets", "Trois sujets chronométrés corrigés"),
]

PHASE1 = [
    ("1 à 2", "Module 0 : pourcentages, calcul littéral, fonctions affines",
     "Passer d'un pourcentage à un coefficient multiplicateur, retrouver une fonction affine par deux points"),
    ("3 à 6", "Module 1 : suites arithmétiques et géométriques", "Écrire le terme général, résoudre un problème de seuil"),
    ("7 à 11", "Module 2 : second degré", "Résoudre équations et inéquations, passer d'une forme à l'autre"),
    ("12 à 13", "Un sujet complet chronométré, puis correction", "Repérer les erreurs récurrentes"),
    ("14", "Relecture de la fiche de formules et du cahier d'erreurs, repos", "Arriver reposé"),
]

REGLES = ["Le calcul à la main vient avant le code.",
          "Un exercice raté est refait trois jours plus tard.",
          "Chaque chapitre donne une page de formules et quelques lignes dans un cahier d'erreurs.",
          "Un module non validé après 2 jours de retard est mis de côté, on y revient en fin de semaine suivante."]


def tous_les_exercices():
    """Exercices des modules, puis questions des sujets 0 (étiquette : numéro de module ou titre du sujet)."""
    from .sujets0 import exercices_des_sujets
    for m in MODULES:
        for e in m["exercices"]:
            yield m["n"], e
    for s, e in exercices_des_sujets():
        yield s["titre"], e


def exercice(ident):
    for _, e in tous_les_exercices():
        if e["id"] == ident:
            return e
    raise KeyError(ident)
