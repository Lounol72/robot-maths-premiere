"""Les deux sujets 0 de l'épreuve anticipée de mathématiques (voie générale, spécialité), Éduscol.

Énoncés repris des sujets officiels ; les corrections sont rédigées ici (non officielles).
Format : 2 heures, calculatrice interdite. Partie 1 : 12 QCM d'automatismes (6 points).
Partie 2 : deux exercices (14 points).
Un exercice sans champ se corrige soi-même : on écrit sur sa copie, puis on compare.
"""

from .banque import ex, nb, qcm

SOURCE = ("Sujets 0 de l'épreuve anticipée de mathématiques, voie générale, spécialité "
          "(ministère de l'Éducation nationale, Éduscol)")
FORMAT = ["Durée : 2 heures. Calculatrice interdite.",
          "Partie 1 : automatismes, 12 questions à choix multiple, 6 points, sans justification.",
          "Partie 2 : deux exercices rédigés, 14 points."]


def q(ident, titre, enonce, options, bon, correction, figure=None):
    e = ex(ident, titre, enonce, [qcm("réponse", options, bon)], correction)
    if figure:
        e["figure"] = figure
    return e


def a_la_main(ident, titre, enonce, correction, figure=None, champs=()):
    e = ex(ident, titre, enonce, list(champs), correction)
    if figure:
        e["figure"] = figure
    return e


def _sujet1():
    p1 = [
        q("s1-q1", "Question 1", "L'inverse du double de 5 est égal à :",
          ["2/5", "1/10", "5/2", "10"], 1, ["Le double de 5 est 10, son inverse est 1/10."]),
        q("s1-q2", "Question 2", "On considère F = a + b/(cd). Lorsque a = 1/2, b = 3, c = 4 et d = −1/4, F vaut :",
          ["−5/2", "−3/2", "5/2", "3/2"], 0,
          ["cd = 4 × (−1/4) = −1, donc b/(cd) = −3.", "F = 1/2 − 3 = −5/2."]),
        q("s1-q3", "Question 3", "Le prix d'un article est multiplié par 0,975. Cela signifie que le prix a connu :",
          ["une baisse de 2,5 %", "une augmentation de 97,5 %", "une baisse de 25 %", "une augmentation de 0,975 %"], 0,
          ["0,975 = 1 − 0,025 : baisse de 2,5 %."]),
        q("s1-q4", "Question 4", "Un prix P augmente de 10 % puis baisse de 10 %. Le nouveau prix est P₁. On peut affirmer que :",
          ["P₁ = P", "P₁ > P", "P₁ < P", "cela dépend de P"], 2,
          ["P₁ = P × 1,1 × 0,9 = 0,99 P.", "Un prix est positif, donc P₁ < P."]),
        q("s1-q5", "Question 5",
          "Un dé à 4 faces donne la face 1 avec la probabilité 0,5, la face 2 avec 1/6, la face 3 avec 0,2 et la face 4 avec x. On a :",
          ["x = 2/15", "x = 2/3", "x = 0,4", "x = 0,1"], 0,
          ["x = 1 − 0,5 − 0,2 − 1/6 = 0,3 − 1/6 = 3/10 − 1/6 = 9/30 − 5/30 = 4/30 = 2/15."]),
        q("s1-q6", "Question 6", "x, y et u sont des réels non nuls tels que 1/x + 1/y = 1/u. On peut affirmer que :",
          ["u = xy/(x + y)", "u = (x + y)/(xy)", "u = xy", "u = x + y"], 0,
          ["1/x + 1/y = (y + x)/(xy), donc 1/u = (x + y)/(xy).", "On prend l'inverse : u = xy/(x + y)."]),
        q("s1-q7", "Question 7", "La figure montre la parabole y = x². L'inéquation x² ≥ 10, sur ℝ, est équivalente à :",
          ["−√10 ≤ x ≤ √10", "x ≤ −√10 ou x ≥ √10", "x ≥ √10", "x = √10 ou x = −√10"], 1,
          ["La parabole est au-dessus de la droite y = 10 à gauche de −√10 et à droite de √10.",
           "Ne pas oublier les x négatifs : (−4)² = 16 ≥ 10."], figure="s1-q7"),
        q("s1-q8", "Question 8", "La droite 𝒟 est représentée sur la figure, dans un repère orthonormé. Une équation de 𝒟 est :",
          ["y = −(3/2)x + 2", "y = (2/3)x + 2", "2x − 3y − 6 = 0", "x/3 + y/2 − 1 = 0"], 3,
          ["On lit deux points : (0 ; 2) et (3 ; 0).", "Coefficient directeur : (0 − 2)/(3 − 0) = −2/3, ordonnée à l'origine 2 : y = −(2/3)x + 2.",
           "Vérification de la réponse d : (0 ; 2) donne 0 + 1 − 1 = 0 et (3 ; 0) donne 1 + 0 − 1 = 0."], figure="s1-q8"),
        q("s1-q9", "Question 9",
          "f₁(x) = x² − (1 − x)², f₂(x) = x/2 − (1 + 1/√2), f₃(x) = (5 − (2/3)x)/0,7. Lesquelles sont affines ?",
          ["aucune", "toutes", "uniquement f₁", "uniquement f₂ et f₃"], 1,
          ["f₁(x) = x² − (1 − 2x + x²) = 2x − 1 : affine.", "f₂(x) = (1/2)x − (1 + 1/√2) : affine.",
           "f₃(x) = 5/0,7 − (2/(3 × 0,7))x : affine. Les trois le sont."]),
        q("s1-q10", "Question 10", "Une seule de ces fonctions peut être représentée par la parabole 𝒫 de la figure. Laquelle ?",
          ["x ↦ x² − 10", "x ↦ −x² − 10", "x ↦ −x² + 10", "x ↦ −x² + 10x"], 2,
          ["La parabole est tournée vers le bas : a < 0.", "Son sommet est sur l'axe des ordonnées, au-dessus de l'axe des abscisses : −x² + 10."],
          figure="s1-q10"),
        q("s1-q11", "Question 11",
          "Les points A, B, R et S sont sur la courbe 𝒞 de f (figure). L'inéquation x × f(x) > 0 est vérifiée par :",
          ["x_{A} et x_{B}", "x_{A} et x_{R}", "x_{A} et x_{S}", "x_{A}, x_{B} et x_{S}"], 1,
          ["x × f(x) > 0 : x et f(x) ont le même signe.",
           "A : x < 0 et f(x) < 0, oui. B : x < 0 et f(x) > 0, non.",
           "R : x > 0 et f(x) > 0, oui. S : x > 0 et f(x) < 0, non."], figure="s1-q11"),
        q("s1-q12", "Question 12",
          "Notes 10, 8 et 16, de coefficients 1, 2 et x. Que doit valoir x pour que la moyenne m soit égale à 15 ?",
          ["impossible", "x = 10^{−3}", "x = 3", "x = 19"], 3,
          ["m = (10 + 16 + 16x)/(3 + x).", "(26 + 16x) = 15(3 + x) ⇔ 26 + 16x = 45 + 15x ⇔ x = 19."]),
    ]
    ex1 = [
        a_la_main("s1-e1-1", "Exercice 1, question 1",
                  "OABC est un carré de côté 4 : A(4 ; 0), B(4 ; 4), C(0 ; 4), et I(4 ; 3). "
                  "Donner les coordonnées de OI et OC, puis le produit scalaire OI · OC.",
                  ["OI(4 ; 3) et OC(0 ; 4).", "OI · OC = 4 × 0 + 3 × 4 = 12."], figure="s1-ex1",
                  champs=[nb("x de OI", 4), nb("y de OI", 3), nb("OI · OC", 12)]),
        a_la_main("s1-e1-2", "Exercice 1, question 2",
                  "H est le projeté orthogonal de C sur la droite (OI). Exprimer OI · OC avec les longueurs OH et OI, "
                  "calculer OI, puis en déduire OH.",
                  ["H est sur [OI], donc OI · OC = OI · OH = OI × OH.",
                   "OI = √(4² + 3²) = √25 = 5.", "5 × OH = 12, donc OH = 12/5 = 2,4."], figure="s1-ex1",
                  champs=[nb("OI", 5), nb("OH", 2.4, tol=1e-6)]),
        a_la_main("s1-e1-3", "Exercice 1, question 3",
                  "Déterminer une équation cartésienne de (CH) sous la forme 4x + 3y + c = 0. "
                  "Justifier que le cercle ℰ de centre D(2 ; 2) et de rayon 0,5 a pour équation "
                  "x² + y² − 4x − 4y + 7,75 = 0. Le point M(1,5 ; 2) est-il sur ℰ et sur (CH) ?",
                  ["(CH) est perpendiculaire à (OI) : OI(4 ; 3) est un vecteur normal, d'où 4x + 3y + c = 0.",
                   "C(0 ; 4) est sur la droite : 12 + c = 0, c = −12. Équation : 4x + 3y − 12 = 0.",
                   "ℰ : (x − 2)² + (y − 2)² = 0,25 ⇔ x² − 4x + 4 + y² − 4y + 4 − 0,25 = 0 ⇔ x² + y² − 4x − 4y + 7,75 = 0.",
                   "M : (1,5 − 2)² + 0² = 0,25, donc M est sur ℰ. 4 × 1,5 + 3 × 2 − 12 = 0, donc M est sur (CH).",
                   "M appartient à l'intersection."], figure="s1-ex1",
                  champs=[nb("c", -12), qcm("M est à l'intersection ?", ["oui", "non"], 0)]),
    ]
    ex2 = [
        a_la_main("s1-e2-1", "Exercice 2, question 1.a",
                  "g(x) = x² − 5x + 4. Étudier le signe de g sur ℝ : donner ses racines.",
                  ["Δ = 25 − 16 = 9, racines (5 − 3)/2 = 1 et (5 + 3)/2 = 4 : g(x) = (x − 1)(x − 4).",
                   "a = 1 > 0 : g est positive sur ]−∞ ; 1] ∪ [4 ; +∞[ et négative sur [1 ; 4]."],
                  champs=[nb("plus petite racine", 1), nb("plus grande racine", 4)]),
        a_la_main("s1-e2-2", "Exercice 2, question 1.b et 1.c",
                  "Aₙ est le point de la courbe de g d'abscisse n, et aₙ le coefficient directeur de (AₙA_{n+1}). "
                  "Justifier que aₙ = 2n − 4, puis donner la nature de la suite (aₙ), sa raison et a₀.",
                  ["aₙ = (g(n + 1) − g(n)) / ((n + 1) − n) = g(n + 1) − g(n).",
                   "g(n + 1) = n² + 2n + 1 − 5n − 5 + 4 = n² − 3n, et g(n) = n² − 5n + 4.",
                   "aₙ = (n² − 3n) − (n² − 5n + 4) = 2n − 4.",
                   "a_{n+1} − aₙ = 2 : suite arithmétique de raison 2 et de premier terme a₀ = −4."],
                  champs=[qcm("nature", ["arithmétique", "géométrique", "ni l'une ni l'autre"], 0),
                          nb("raison", 2), nb("a₀", -4)]),
        a_la_main("s1-e2-3", "Exercice 2, question 2.a et 2.b",
                  "f(x) = x − 5 + 4/x sur [0,5 ; 8]. Vérifier que f(x) = g(x)/x, puis donner la position de la courbe 𝒞 "
                  "par rapport à l'axe des abscisses.",
                  ["x − 5 + 4/x = (x² − 5x + 4)/x = g(x)/x.",
                   "Sur [0,5 ; 8], x > 0 : f(x) a le signe de g(x).",
                   "𝒞 est au-dessus de l'axe sur [0,5 ; 1[ et ]4 ; 8], en dessous sur ]1 ; 4[, et le coupe en x = 1 et x = 4."]),
        a_la_main("s1-e2-4", "Exercice 2, question 2.c et 2.d",
                  "Montrer que f'(x) = (x − 2)(x + 2)/x², puis dresser le tableau de variations de f sur [0,5 ; 8]. "
                  "Donner le minimum de f et les valeurs aux bornes.",
                  ["f'(x) = 1 − 4/x² = (x² − 4)/x² = (x − 2)(x + 2)/x².",
                   "Sur [0,5 ; 8] : x² > 0 et x + 2 > 0, donc f'(x) a le signe de x − 2.",
                   "f décroît sur [0,5 ; 2] et croît sur [2 ; 8].",
                   "f(0,5) = 0,5 − 5 + 8 = 3,5 ; f(2) = 2 − 5 + 2 = −1 ; f(8) = 8 − 5 + 0,5 = 3,5."],
                  champs=[nb("x du minimum", 2), nb("minimum", -1), nb("f(0,5)", 3.5, tol=1e-6), nb("f(8)", 3.5, tol=1e-6)]),
        a_la_main("s1-e2-5", "Exercice 2, question 2.e",
                  "Faire un schéma de l'allure de 𝒞 qui montre les résultats de 2.b et 2.d.",
                  ["Points à placer : (0,5 ; 3,5), (1 ; 0), (2 ; −1) minimum, (4 ; 0), (8 ; 3,5).",
                   "La courbe descend jusqu'en (2 ; −1), puis remonte ; elle passe sous l'axe entre 1 et 4."]),
    ]
    return {"id": "s0-1", "titre": "Sujet 0 n° 1", "duree": 120,
            "parties": [{"titre": "Partie 1 : automatismes (QCM, 6 points)", "exercices": p1},
                        {"titre": "Partie 2, exercice 1 : produit scalaire et géométrie repérée", "exercices": ex1},
                        {"titre": "Partie 2, exercice 2 : second degré, suites et dérivation", "exercices": ex2}]}


def _sujet2():
    p1 = [
        q("s2-q1", "Question 1", "Avec l'arbre de la figure, on cherche p(B). On a :",
          ["p(B) = 0,18", "p(B) = 0,12", "p(B) = 0,66", "p(B) = 0,3"], 0,
          ["p(A) = 0,4, p_{A}(B) = 0,3 ; p(Ā) = 0,6 et p_{Ā}(B) = 1 − 0,9 = 0,1.",
           "p(B) = 0,4 × 0,3 + 0,6 × 0,1 = 0,12 + 0,06 = 0,18."], figure="s2-q1"),
        q("s2-q2", "Question 2", "Une tablette coûte 200 euros. Son prix diminue de 30 %. Le nouveau prix est :",
          ["140 euros", "170 euros", "194 euros", "197 euros"], 0, ["200 × 0,7 = 140."]),
        q("s2-q3", "Question 3", "Une réduction de 50 % suivie d'une augmentation de 50 % équivaut à :",
          ["une réduction de 50 %", "une réduction de 25 %", "une augmentation de 25 %", "une augmentation de 75 %"], 1,
          ["0,5 × 1,5 = 0,75 = 1 − 0,25 : réduction de 25 %."]),
        q("s2-q4", "Question 4",
          "Le quart des élèves d'un lycée sont internes, et la moitié des internes sont des filles. "
          "La proportion de filles internes parmi tous les élèves est :",
          ["4 %", "12,5 %", "25 %", "50 %"], 1, ["1/4 × 1/2 = 1/8 = 0,125 = 12,5 %."]),
        q("s2-q5", "Question 5", "N = 10⁷ / 5². On a :",
          ["N = 2⁵", "N = 20 000", "N = 1/10⁵", "N = 4 × 10⁵"], 3,
          ["10⁷ / 25 = 10⁷ × 4 / 100 = 4 × 10⁵."]),
        q("s2-q6", "Question 6",
          "Un appareil a besoin de 7,5 × 10⁶ J pour démarrer. Sachant que 1 kWh = 3,6 × 10⁶ J, cela fait :",
          ["0,5 kWh", "2,08 kWh", "5,3 kWh", "20,35 kWh"], 1,
          ["7,5 × 10⁶ / (3,6 × 10⁶) = 7,5 / 3,6, un peu plus de 2 (3,6 × 2 = 7,2) : 2,08 kWh."]),
        q("s2-q7", "Question 7", "La droite d passe par A(0 ; −1) et B(2 ; 5). Son coefficient directeur vaut :",
          ["−1/2", "2", "3", "1/3"], 2, ["(5 − (−1))/(2 − 0) = 6/2 = 3."]),
        q("s2-q8", "Question 8", "On a représenté une droite D (figure). La seule équation susceptible de la représenter est :",
          ["2x − y = 0", "2x + y + 1 = 0", "y = x² − (x + 1)² + 1", "y = 2x − 1"], 2,
          ["D passe par l'origine et descend.", "x² − (x + 1)² + 1 = x² − x² − 2x − 1 + 1 = −2x : droite passant par l'origine, de pente −2.",
           "a : pente 2, elle monte. b et d : elles ne passent pas par l'origine."], figure="s2-q8"),
        q("s2-q9", "Question 9", "S est l'ensemble des solutions de x² = 10 sur ℝ. On a :",
          ["S = {−5 ; 5}", "S = {−√5 ; √5}", "S = {−√10 ; √10}", "S = ∅"], 2, ["x² = 10 ⇔ x = √10 ou x = −√10."]),
        q("s2-q10", "Question 10", "Le tableau de signes de f(x) = (3x − 15)(x + 2) sur ℝ est :",
          ["racines −2 et 5 ; signes + 0 − 0 +", "racines −2 et 5 ; signes − 0 + 0 −",
           "racines −5 et 2 ; signes + 0 − 0 +", "racines −5 et 2 ; signes − 0 + 0 −"], 0,
          ["3x − 15 = 0 ⇔ x = 5 et x + 2 = 0 ⇔ x = −2.",
           "En développant, le coefficient de x² est 3 > 0 : positif à l'extérieur des racines."]),
        q("s2-q11", "Question 11", "La forme développée de (2x + 0,5)² est :",
          ["4x² + x + 0,25", "4x² + 4x + 2", "4x² + 2x + 0,25", "4x² + 2x + 1"], 2,
          ["(2x)² + 2 × 2x × 0,5 + 0,5² = 4x² + 2x + 0,25."]),
        q("s2-q12", "Question 12", "L'accélération centripète vaut a = v²/R (v et R positifs). On en tire :",
          ["v = aR²", "v = √(aR)", "v = √(a/R)", "v = a²/R"], 1, ["v² = aR, et v > 0 : v = √(aR)."]),
    ]
    ex1 = [
        a_la_main("s2-e1-1", "Exercice 1, question 1",
                  "En 2020, une ville compte 10 000 habitants. On modélise par u₀ = 10 000 et u_{n+1} = 1,08uₙ − 300, "
                  "où uₙ est la population en 2020 + n. Que représente u₁ ? Calculer u₁.",
                  ["u₁ est la population en 2021.", "u₁ = 1,08 × 10 000 − 300 = 10 800 − 300 = 10 500."],
                  champs=[nb("u₁", 10500)]),
        a_la_main("s2-e1-2", "Exercice 1, question 2.a à 2.c",
                  "vₙ = uₙ − 3750. Déterminer v₀, démontrer que v_{n+1} = 1,08vₙ et donner la nature de (vₙ).",
                  ["v₀ = 10 000 − 3750 = 6250.",
                   "v_{n+1} = u_{n+1} − 3750 = 1,08uₙ − 300 − 3750 = 1,08uₙ − 4050.",
                   "Or 4050 = 1,08 × 3750, donc v_{n+1} = 1,08(uₙ − 3750) = 1,08vₙ.",
                   "(vₙ) est géométrique de raison 1,08 et de premier terme 6250."],
                  champs=[nb("v₀", 6250), qcm("nature", ["arithmétique", "géométrique", "ni l'une ni l'autre"], 1),
                          nb("raison", 1.08, tol=1e-6)]),
        a_la_main("s2-e1-3", "Exercice 1, question 2.d et 2.e",
                  "Exprimer vₙ en fonction de n, puis en déduire que uₙ = 6250 × 1,08ⁿ + 3750.",
                  ["Suite géométrique : vₙ = v₀ × qⁿ = 6250 × 1,08ⁿ.",
                   "uₙ = vₙ + 3750 = 6250 × 1,08ⁿ + 3750."]),
        a_la_main("s2-e1-4", "Exercice 1, question 3",
                  "Le tableau (figure) donne uₙ pour n de 0 à 19. Une école ouvrira dès que la population atteindra "
                  "19 000 habitants, et sa construction dure deux ans. En quelle année faut-il commencer la construction ?",
                  ["u_{11} ≈ 18 322 < 19 000 et u_{12} ≈ 19 488 ≥ 19 000.",
                   "La population atteint 19 000 en 2020 + 12 = 2032.",
                   "Deux ans de travaux : il faut commencer en 2030."], figure="s2-tableur",
                  champs=[nb("année", 2030)]),
    ]
    ex2 = [
        a_la_main("s2-e2-1", "Exercice 2, partie A",
                  "P(x) = 2x² + x − 10 sur [−5 ; 3]. Déterminer les racines de P, l'axe de symétrie de la parabole "
                  "y = P(x), puis le tableau de signes de P sur [−5 ; 3].",
                  ["Δ = 1 + 80 = 81, racines (−1 − 9)/4 = −2,5 et (−1 + 9)/4 = 2.",
                   "L'axe de symétrie passe par le milieu des racines : x = (−2,5 + 2)/2 = −0,25.",
                   "a = 2 > 0 : P positive sur [−5 ; −2,5[ et ]2 ; 3], négative sur ]−2,5 ; 2[."],
                  champs=[nb("plus petite racine", -2.5, tol=1e-6), nb("plus grande racine", 2),
                          nb("axe : x =", -0.25, tol=1e-6)]),
        a_la_main("s2-e2-2", "Exercice 2, partie B, questions 1 et 2",
                  "La figure montre la courbe de f sur [−5 ; 3] ; la tangente en A, d'abscisse 2, est horizontale. "
                  "Donner f'(2), puis résoudre graphiquement f'(x) < 0.",
                  ["Tangente horizontale : f'(2) = 0.",
                   "f'(x) < 0 là où la courbe descend : environ sur ]−2,5 ; 2[."], figure="s2-ex2",
                  champs=[nb("f'(2)", 0), nb("borne gauche (environ)", -2.5, tol=0.26), nb("borne droite", 2, tol=0.11)]),
        a_la_main("s2-e2-3", "Exercice 2, partie B, question 3",
                  "f(x) = (4x² − 14x + 8)e^{0,5x}. Démontrer que f'(x) = P(x)e^{0,5x}.",
                  ["Produit uv avec u(x) = 4x² − 14x + 8, u'(x) = 8x − 14, v(x) = e^{0,5x}, v'(x) = 0,5e^{0,5x}.",
                   "f'(x) = (8x − 14)e^{0,5x} + 0,5(4x² − 14x + 8)e^{0,5x}.",
                   "= (8x − 14 + 2x² − 7x + 4)e^{0,5x} = (2x² + x − 10)e^{0,5x} = P(x)e^{0,5x}."]),
        a_la_main("s2-e2-4", "Exercice 2, partie B, question 4",
                  "Avec la partie A, dresser le tableau de variations de f sur [−5 ; 3] (sans calculer les images).",
                  ["e^{0,5x} > 0, donc f'(x) a le signe de P(x).",
                   "f croît sur [−5 ; −2,5], décroît sur [−2,5 ; 2], croît sur [2 ; 3].",
                   "Maximum local en −2,5, minimum local en 2."],
                  champs=[qcm("sur [−2,5 ; 2], f est", ["croissante", "décroissante"], 1)]),
    ]
    return {"id": "s0-2", "titre": "Sujet 0 n° 2", "duree": 120,
            "parties": [{"titre": "Partie 1 : automatismes (QCM, 6 points)", "exercices": p1},
                        {"titre": "Partie 2, exercice 1 : suites", "exercices": ex1},
                        {"titre": "Partie 2, exercice 2 : second degré, dérivation et exponentielle", "exercices": ex2}]}


SUJETS = [_sujet1(), _sujet2()]


def exercices_des_sujets():
    for s in SUJETS:
        for p in s["parties"]:
            for e in p["exercices"]:
                yield s, e
