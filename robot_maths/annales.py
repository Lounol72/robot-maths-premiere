"""Annales du bac de spécialité mathématiques (terminale, voie générale).

Énoncés repris des sujets officiels ; les corrections sont rédigées ici (non officielles).
Un exercice sans champ se corrige soi-même : on écrit sur sa copie, puis on compare.
"""

import math
from math import log

from .banque import ex, nb, qcm, tr


def a_la_main(ident, titre, enonce, correction, figure=None, champs=()):
    e = ex(ident, titre, enonce, list(champs), correction)
    if figure:
        e["figure"] = figure
    return e

FORMAT = ["Durée : 4 heures. Calculatrice autorisée (mode examen actif).",
          "Quatre exercices indépendants, à traiter tous.",
          "Toute trace de recherche, même incomplète, est valorisée : écrire ce qu'on tente."]

VF = ["vraie", "fausse"]


def _bac2026_j1():
    pvc = 0.75 - 0.3 * 0.8
    ex1 = [
        a_la_main("b26-e1-1", "Exercice 1, partie A, question 1",
                  "Parmi les familles qui traversent, 30 % réservent un emplacement pour un véhicule (V) et, parmi elles, "
                  "80 % réservent une cabine (C). 75 % des familles réservent une cabine. Donner P(C), puis construire "
                  "l'arbre (V, V̄ puis C, C̄) en complétant les probabilités connues.",
                  ["P(C) = 0,75.", "Premier niveau : P(V) = 0,3 et P(V̄) = 0,7.",
                   "Après V : P_{V}(C) = 0,8 et P_{V}(C̄) = 0,2. Les branches après V̄ se trouvent à la question 4."],
                  champs=[nb("P(C)", 0.75, tol=1e-9), nb("P(V̄)", 0.7, tol=1e-9), nb("P_{V}(C̄)", 0.2, tol=1e-9)]),
        a_la_main("b26-e1-2", "Exercice 1, partie A, questions 2 et 3",
                  "Calculer P(V ∩ C), puis la probabilité qu'une famille qui a réservé une cabine ait aussi réservé "
                  "un emplacement pour un véhicule.",
                  ["P(V ∩ C) = P(V) × P_{V}(C) = 0,3 × 0,8 = 0,24.",
                   "P_{C}(V) = P(V ∩ C)/P(C) = 0,24/0,75 = 0,32."],
                  champs=[nb("P(V ∩ C)", 0.24, tol=1e-9), nb("P_{C}(V)", 0.32, tol=1e-9)]),
        a_la_main("b26-e1-3", "Exercice 1, partie A, question 4",
                  "Déterminer P_{V̄}(C), arrondie à 10^{−2}, et l'interpréter.",
                  ["Probabilités totales : P(C) = P(V ∩ C) + P(V̄ ∩ C), donc P(V̄ ∩ C) = 0,75 − 0,24 = 0,51.",
                   f"P_{{V̄}}(C) = 0,51/0,7 = {tr(pvc / 0.7)}, soit 0,73 arrondi à 10^{{−2}}.",
                   "Parmi les familles sans véhicule, environ 73 % réservent une cabine."],
                  champs=[nb("P_{V̄}(C)", pvc / 0.7, tol=0.006)]),
        a_la_main("b26-e1-4", "Exercice 1, partie B, question 1",
                  "X (suppléments, en €) prend les valeurs 0, 70, 100, 170 avec les probabilités 0,19 ; 0,06 ; 0,51 ; 0,24. "
                  "Justifier que E(X) = 96 et V(X) = 3114.",
                  ["E(X) = 0 × 0,19 + 70 × 0,06 + 100 × 0,51 + 170 × 0,24 = 4,2 + 51 + 40,8 = 96.",
                   "E(X²) = 4900 × 0,06 + 10 000 × 0,51 + 28 900 × 0,24 = 294 + 5100 + 6936 = 12 330.",
                   "V(X) = E(X²) − E(X)² = 12 330 − 9216 = 3114."],
                  champs=[nb("E(X²)", 12330)]),
        a_la_main("b26-e1-5", "Exercice 1, partie B, question 2",
                  "Y (extras) : E(Y) = 104, V(Y) = 1686, X et Y indépendantes. Une remise de 40 % s'applique à tout. "
                  "Justifier que Z = 0,6(X + Y), puis que E(Z) = 120 et V(Z) = 1728.",
                  ["Une baisse de 40 % multiplie par 1 − 0,4 = 0,6 : Z = 0,6(X + Y).",
                   "E(Z) = 0,6(E(X) + E(Y)) = 0,6 × 200 = 120.",
                   "Indépendantes : V(Z) = 0,6² (V(X) + V(Y)) = 0,36 × 4800 = 1728."]),
        a_la_main("b26-e1-6", "Exercice 1, partie B, question 3",
                  "Mₙ = (Z₁ + … + Zₙ)/n, les Zᵢ indépendantes de même loi que Z. Montrer que E(Mₙ) = 120 et "
                  "V(Mₙ) = 1728/n, puis trouver le plus petit n pour lequel Bienaymé-Tchebychev assure "
                  "P(114 < Mₙ < 126) ≥ 0,85. Interpréter.",
                  ["E(Mₙ) = (1/n) × n × 120 = 120 ; V(Mₙ) = (1/n²) × n × 1728 = 1728/n.",
                   "114 < Mₙ < 126 ⇔ |Mₙ − 120| < 6, et P(|Mₙ − 120| ≥ 6) ≤ (1728/n)/6² = 48/n.",
                   "Donc P(114 < Mₙ < 126) ≥ 1 − 48/n, et 1 − 48/n ≥ 0,85 ⇔ n ≥ 48/0,15 = 320.",
                   "Avec au moins 320 familles, le prix moyen payé est entre 114 € et 126 € avec une probabilité d'au moins 0,85."],
                  champs=[nb("n", 320)]),
    ]
    ex2 = [
        a_la_main("b26-e2-1", "Exercice 2, affirmation 1",
                  "Espace muni d'un repère orthonormé. A(3 ; 0 ; 2), B(2 ; 1 ; −3), plan (P) : −x + y − 5z − 0,5 = 0. "
                  "Affirmation 1 : (P) est orthogonal à (AB) et passe par le milieu de [AB]. Vraie ou fausse ? Justifier.",
                  ["AB(−1 ; 1 ; −5) est égal au vecteur normal n(−1 ; 1 ; −5) de (P) : (P) est orthogonal à (AB).",
                   "Milieu I(2,5 ; 0,5 ; −0,5) : −2,5 + 0,5 + 2,5 − 0,5 = 0, donc I est dans (P).",
                   "Affirmation vraie."],
                  champs=[qcm("affirmation 1", VF, 0)]),
        a_la_main("b26-e2-2", "Exercice 2, affirmation 2",
                  "(d) : x = t, y = −1,5 − t, z = 2 − 2t. Affirmation 2 : (d) et (AB) sont sécantes. Vraie ou fausse ?",
                  ["(AB) : x = 3 − s, y = s, z = 2 − 5s.",
                   "Égaler x et y : t = 3 − s et −1,5 − t = s donnent −1,5 − 3 + s = s, soit −4,5 = 0 : impossible.",
                   "Aucun point commun (et vecteurs directeurs non colinéaires) : droites non coplanaires. Affirmation fausse."],
                  champs=[qcm("affirmation 2", VF, 1)]),
        a_la_main("b26-e2-3", "Exercice 2, affirmation 3",
                  "C(1,5 ; −3 ; −1). Affirmation 3 : l'angle ACB, arrondi à 10^{−1}, mesure 70,5°. Vraie ou fausse ?",
                  ["CA(1,5 ; 3 ; 3) et CB(0,5 ; 4 ; −2) : CA · CB = 0,75 + 12 − 6 = 6,75.",
                   "‖CA‖ = √20,25 = 4,5 et ‖CB‖ = √20,25 = 4,5.",
                   f"cos(ACB) = 6,75/20,25 = 1/3, donc ACB = {tr(math.degrees(math.acos(1 / 3)))}° : affirmation vraie."],
                  champs=[qcm("affirmation 3", VF, 0)]),
        a_la_main("b26-e2-4", "Exercice 2, affirmation 4",
                  "Digicodes à 8 touches. Porte A : 3 symboles différents dans l'ordre. Porte B : 4 symboles différents, "
                  "ordre indifférent. Codes choisis au hasard. Affirmation 4 : Titouan (porte B) a plus de chances "
                  "d'ouvrir que Clotilde (porte A). Vraie ou fausse ?",
                  ["Porte A : arrangements, 8 × 7 × 6 = 336 codes, probabilité 1/336.",
                   "Porte B : combinaisons, C(8, 4) = 70 codes, probabilité 1/70.",
                   "1/70 > 1/336 : affirmation vraie."],
                  champs=[qcm("affirmation 4", VF, 0)]),
    ]
    t20 = -log(0.75) / 0.035
    ex3 = [
        a_la_main("b26-e3-1", "Exercice 3, partie A, questions 1 et 2",
                  "T est solution de (E) : y' = −0,035y + 0,91 et T(0) = 18 (t en dizaines de minutes). Donner les "
                  "solutions de (E), puis montrer que T(t) = 26 − 8e^{−0,035t}.",
                  ["y' = ay + b : y(t) = C e^{at} − b/a, avec −b/a = 0,91/0,035 = 26.",
                   "Solutions : y(t) = C e^{−0,035t} + 26, C réel.",
                   "T(0) = C + 26 = 18, donc C = −8 et T(t) = 26 − 8e^{−0,035t}."],
                  champs=[nb("solution constante", 26)]),
        a_la_main("b26-e3-2", "Exercice 3, partie A, question 3",
                  "Au bout de combien de temps la pièce atteint-elle 20 °C ? Résultat en heures et minutes, à la minute.",
                  ["26 − 8e^{−0,035t} = 20 ⇔ e^{−0,035t} = 0,75 ⇔ t = −ln(0,75)/0,035.",
                   f"t = {tr(t20)} dizaines de minutes, soit {tr(10 * t20)} min.",
                   "À la minute : 82 min, soit 1 h 22 min."],
                  champs=[nb("durée en minutes", 82, tol=0.5)]),
        a_la_main("b26-e3-3", "Exercice 3, partie A, question 4",
                  "Si le chauffage ne s'éteint pas, la température peut-elle dépasser 28 °C ? Justifier.",
                  ["8e^{−0,035t} > 0, donc T(t) < 26 pour tout t.",
                   "La température reste sous 26 °C (elle tend vers 26) : elle ne dépassera jamais 28 °C."],
                  champs=[qcm("dépasse 28 °C ?", ["oui", "non"], 1)]),
        a_la_main("b26-e3-4", "Exercice 3, partie B, questions 1 et 2",
                  "u₀ = 20 et u_{n+1} = 0,965uₙ + 0,35 + 0,07e^{−0,1n}. Montrer que u₁ = 19,72, puis par récurrence "
                  "que uₙ > 10 pour tout n.",
                  ["u₁ = 0,965 × 20 + 0,35 + 0,07 = 19,3 + 0,42 = 19,72.",
                   "Initialisation : u₀ = 20 > 10.",
                   "Hérédité : si uₙ > 10, alors 0,965uₙ > 9,65, donc 0,965uₙ + 0,35 > 10, et 0,07e^{−0,1n} > 0.",
                   "Donc u_{n+1} > 10 : la propriété est vraie pour tout n."],
                  champs=[nb("u₁", 19.72, tol=1e-6)]),
        a_la_main("b26-e3-5", "Exercice 3, partie B, questions 3 et 4",
                  "On admet que (uₙ) est décroissante. En déduire qu'elle converge, montrer que sa limite ℓ vérifie "
                  "ℓ = 0,965ℓ + 0,35, puis calculer ℓ et l'interpréter.",
                  ["Décroissante et minorée par 10 : (uₙ) converge.",
                   "e^{−0,1n} tend vers 0 ; en passant à la limite dans la relation : ℓ = 0,965ℓ + 0,35.",
                   "0,035ℓ = 0,35, donc ℓ = 10 : sans chauffage, la pièce se refroidirait vers 10 °C."],
                  champs=[nb("ℓ", 10)]),
        a_la_main("b26-e3-6", "Exercice 3, partie B, question 5",
                  "Compléter la fonction Python marche() (lignes « while … », « u = … », « n = … ») pour qu'elle renvoie "
                  "le nombre de dizaines de minutes à partir duquel le chauffage se remet en marche (u ≤ 18), "
                  "puis donner ce nombre.",
                  ["while u > 18 :", "    u = 0.965*u + 0.35 + 0.07*exp(-0.1*n)   (avec from math import exp)",
                   "    n = n + 1",
                   "u se calcule avec l'ancienne valeur de n, avant de l'augmenter.",
                   "La fonction renvoie 8 : u₇ > 18 et u₈ ≤ 18, le chauffage se relance au bout de 80 minutes."],
                  champs=[nb("n renvoyé", 8)]),
    ]
    f = lambda x: 1 + 4 * log(x + 1) / (x + 1)
    a, b = 2.0, 100.0
    while b - a > 1e-12:
        m = (a + b) / 2
        a, b = (m, b) if f(m) > 1.5 else (a, m)
    aire = 2 + 2 * log(3) ** 2
    ex4 = [
        a_la_main("b26-e4-1", "Exercice 4, partie A, questions 1 et 2",
                  "f(x) = a + b ln(x + 1)/(x + 1) sur ]−1 ; +∞[. La courbe passe par A(0 ; 1) et T_{A} est sa tangente "
                  "en A (figure). Justifier que a = 1, puis lire f'(0) et le signe de f''(1).",
                  ["f(0) = a + b ln(1)/1 = a, et f(0) = 1 : a = 1.",
                   "f'(0) est le coefficient directeur de T_{A}, qui passe par (0 ; 1) et (1 ; 5) : f'(0) = 4.",
                   "Autour de x = 1, la courbe est sous ses tangentes : f est concave, f''(1) < 0."],
                  figure="b26-ex4", champs=[nb("f'(0)", 4), qcm("signe de f''(1)", ["positif", "négatif"], 1)]),
        a_la_main("b26-e4-2", "Exercice 4, partie A, question 3",
                  "Montrer que f'(x) = b(1 − ln(x + 1))/(x + 1)², puis en déduire b.",
                  ["Quotient u/v avec u = b ln(x + 1), u' = b/(x + 1), v = x + 1, v' = 1.",
                   "f'(x) = (b/(x + 1) × (x + 1) − b ln(x + 1))/(x + 1)² = b(1 − ln(x + 1))/(x + 1)².",
                   "f'(0) = b(1 − 0)/1 = b, et f'(0) = 4 : b = 4."],
                  champs=[nb("b", 4)]),
        a_la_main("b26-e4-3", "Exercice 4, partie B, questions 1 et 2",
                  "Désormais f(x) = 1 + 4 ln(x + 1)/(x + 1). Justifier que y = 1 est asymptote, puis résoudre "
                  "1 − ln(x + 1) > 0 sur ]−1 ; +∞[.",
                  ["Avec X = x + 1 → +∞ : ln(X)/X → 0 (croissances comparées), donc f(x) → 1 : asymptote y = 1 en +∞.",
                   "1 − ln(x + 1) > 0 ⇔ ln(x + 1) < 1 ⇔ x + 1 < e ⇔ x < e − 1.",
                   "Solutions : ]−1 ; e − 1[."],
                  champs=[nb("borne droite", math.e - 1)]),
        a_la_main("b26-e4-4", "Exercice 4, partie B, question 3",
                  "lim f = −∞ en −1. Dresser le tableau de variations complet de f avec la valeur exacte de son extremum.",
                  ["f'(x) a le signe de 1 − ln(x + 1) ((x + 1)² > 0 et b = 4 > 0).",
                   "f croît sur ]−1 ; e − 1], décroît sur [e − 1 ; +∞[.",
                   f"Maximum : f(e − 1) = 1 + 4 ln(e)/e = 1 + 4/e = {tr(1 + 4 / math.e)}.",
                   "Limites : −∞ en −1, 1 en +∞."],
                  champs=[nb("maximum", 1 + 4 / math.e)]),
        a_la_main("b26-e4-5", "Exercice 4, partie B, question 4",
                  "Montrer que f(x) = 1,5 a une unique solution α dans [2 ; +∞[ et en donner une valeur arrondie à 10^{−1}.",
                  ["2 > e − 1 : f est continue et strictement décroissante sur [2 ; +∞[.",
                   f"f(2) = 1 + 4 ln(3)/3 = {tr(f(2))} > 1,5 et f tend vers 1 < 1,5 en +∞.",
                   "Corollaire du TVI : une unique solution α.",
                   f"Calculatrice : f(25) = {tr(f(25))} > 1,5 et f(25,1) = {tr(f(25.1))} < 1,5. α = {tr(a)}, soit 25,1 à 10^{{−1}}."],
                  champs=[nb("α", a, tol=0.06)]),
        a_la_main("b26-e4-6", "Exercice 4, partie B, question 5",
                  "Montrer que ∫₀² ln(x + 1)/(x + 1) dx = (ln 3)²/2, puis calculer l'aire du domaine entre l'axe des "
                  "abscisses, la courbe, l'axe des ordonnées et la droite x = 2.",
                  ["ln(x + 1)/(x + 1) = u'u avec u = ln(x + 1) : primitive u²/2, d'où [(ln(x + 1))²/2]₀² = (ln 3)²/2.",
                   "Sur [0 ; 2], f ≥ 1 > 0 : l'aire est ∫₀² f(x) dx = ∫₀² 1 dx + 4 × (ln 3)²/2.",
                   f"Aire = 2 + 2(ln 3)² = {tr(aire)} u.a."],
                  champs=[nb("aire", aire)]),
    ]
    return {"id": "bac26-j1", "titre": "Bac 2026, métropole, jour 1", "duree": 240,
            "source": "Baccalauréat général, épreuve d'enseignement de spécialité mathématiques, session 2026, "
                      "16 juin 2026 (sujet 26-MATJ1ME1)",
            "format": FORMAT, "calculatrice": True,
            "parties": [{"titre": "Exercice 1 (5 points) : probabilités conditionnelles, variables aléatoires", "exercices": ex1},
                        {"titre": "Exercice 2 (4 points) : vrai ou faux, espace et dénombrement", "exercices": ex2},
                        {"titre": "Exercice 3 (6 points) : équation différentielle et suite", "exercices": ex3},
                        {"titre": "Exercice 4 (5 points) : logarithme, convexité, intégrale", "exercices": ex4}]}


SUJETS = [_bac2026_j1()]


def exercices_des_sujets():
    for s in SUJETS:
        for p in s["parties"]:
            for e in p["exercices"]:
                yield s, e
