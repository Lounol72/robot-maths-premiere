// Fichier produit par python -m robot_maths.exporter : ne pas modifier à la main.
window.BANQUE = {
 "modules": [
  {
   "n": 0,
   "titre": "Fondations, du capteur à Python",
   "robot": "Lire un capteur : valeur numérique, tension, distance",
   "chapitres": "Pourcentages, coefficient multiplicateur, calcul littéral, fonctions affines, lecture graphique, Python",
   "duree": "2 jours (phase 1)",
   "exercices": [
    {
     "id": "m0-e1",
     "titre": "Étalonner le capteur",
     "enonce": "Le capteur donne 1,0 V à 20 cm et 3,0 V à 100 cm. La distance est une fonction affine de la tension : d = aV + b. Trouver a et b.",
     "champs": [
      {
       "type": "nombre",
       "label": "a",
       "valeur": 40,
       "tol": 1e-09,
       "affiche": "40"
      },
      {
       "type": "nombre",
       "label": "b",
       "valeur": -20,
       "tol": 1e-09,
       "affiche": "−20"
      }
     ],
     "correction": [
      "a = (100 − 20) / (3 − 1) = 80 / 2 = 40.",
      "b : 20 = 40 × 1 + b, donc b = −20.",
      "Donc d = 40V − 20. Vérification : 40 × 3 − 20 = 100."
     ],
     "indice": "Le coefficient a est le taux de variation : (d₂ − d₁) / (V₂ − V₁).",
     "seance": 1
    },
    {
     "id": "m0-e2",
     "titre": "Du nombre lu à la distance",
     "enonce": "Le capteur renvoie n = 512. Avec V = 5n/1023 et d = 40V − 20, calculer V puis d.",
     "champs": [
      {
       "type": "nombre",
       "label": "V",
       "valeur": 2.5024437927663734,
       "unite": "V",
       "tol": 0.006,
       "affiche": "2,502…"
      },
      {
       "type": "nombre",
       "label": "d",
       "valeur": 80.09775171065493,
       "tol": 0.05,
       "unite": "cm",
       "affiche": "80,097…"
      }
     ],
     "correction": [
      "V = 5 × 512 / 1023 = 2,502… V.",
      "d = 40 × 2,502… − 20 = 80,097… cm.",
      "Garder la valeur exacte de V dans la calculatrice pour calculer d."
     ],
     "indice": "Calcule V d'abord, sans l'arrondir, puis remplace dans d.",
     "seance": 1
    },
    {
     "id": "m0-e3",
     "titre": "Résistance de la LED",
     "enonce": "Une LED demande 2 V et 20 mA. Elle est alimentée en 5 V. Quelle résistance placer en série ? (loi d'Ohm : U = R × I)",
     "champs": [
      {
       "type": "nombre",
       "label": "R",
       "valeur": 150,
       "unite": "Ω",
       "tol": 1e-09,
       "affiche": "150"
      }
     ],
     "correction": [
      "La résistance reçoit la tension restante : 5 − 2 = 3 V.",
      "20 mA = 0,020 A.",
      "R = U / I = 3 / 0,020 = 150 Ω."
     ],
     "indice": "Convertis les milliampères en ampères avant de diviser.",
     "seance": 1
    },
    {
     "id": "m0-e4",
     "titre": "Hausse puis baisse",
     "enonce": "Une valeur augmente de 15 %, puis diminue de 15 %. Quelle est l'évolution globale en % ? (négatif pour une baisse)",
     "champs": [
      {
       "type": "nombre",
       "label": "évolution",
       "valeur": -2.2500000000000075,
       "tol": 0.01,
       "unite": "%",
       "affiche": "−2,25"
      }
     ],
     "correction": [
      "Coefficients : 1 + 15/100 = 1,15 puis 1 − 15/100 = 0,85.",
      "Coefficient global : 1,15 × 0,85 = 0,9775.",
      "Évolution : 0,9775 − 1 = −0,0225, soit −2,25 %.",
      "Une hausse puis une baisse du même pourcentage ne se compensent pas."
     ],
     "indice": "Multiplie les coefficients multiplicateurs, n'additionne pas les pourcentages.",
     "seance": 1
    },
    {
     "id": "m0-e5",
     "titre": "Coefficient d'une baisse",
     "enonce": "Quel est le coefficient multiplicateur d'une baisse de 8 % ?",
     "champs": [
      {
       "type": "nombre",
       "label": "coefficient",
       "valeur": 0.92,
       "tol": 1e-09,
       "affiche": "0,92"
      }
     ],
     "correction": [
      "Baisse de t % : coefficient 1 − t/100.",
      "1 − 8/100 = 0,92."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m0-e6",
     "titre": "Taux d'évolution",
     "enonce": "Le prix d'un capteur passe de 80 € à 92 €. Quel est le taux d'évolution en % ?",
     "champs": [
      {
       "type": "nombre",
       "label": "taux",
       "valeur": 15,
       "unite": "%",
       "tol": 1e-09,
       "affiche": "15"
      }
     ],
     "correction": [
      "Taux = (valeur finale − valeur initiale) / valeur initiale.",
      "(92 − 80) / 80 = 12 / 80 = 0,15, soit 15 %."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m0-e7",
     "titre": "Taux réciproque",
     "enonce": "Après une hausse de 25 %, quelle évolution en % ramène à la valeur de départ ? (négatif pour une baisse)",
     "champs": [
      {
       "type": "nombre",
       "label": "évolution",
       "valeur": -20,
       "unite": "%",
       "tol": 1e-09,
       "affiche": "−20"
      }
     ],
     "correction": [
      "Coefficient de la hausse : 1,25.",
      "Coefficient réciproque : 1 / 1,25 = 0,8.",
      "0,8 − 1 = −0,2 : une baisse de 20 %, et non de 25 %."
     ],
     "indice": "Le coefficient réciproque de c est 1/c.",
     "seance": 2
    },
    {
     "id": "m0-e8",
     "titre": "Fonction affine par deux points",
     "enonce": "Une fonction affine f vérifie f(2) = 7 et f(5) = 16. Écrire f(x) = ax + b.",
     "champs": [
      {
       "type": "nombre",
       "label": "a",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "b",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "a = (16 − 7) / (5 − 2) = 9 / 3 = 3.",
      "7 = 3 × 2 + b, donc b = 1.",
      "Vérification : 3 × 5 + 1 = 16."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m0-e9",
     "titre": "Identité remarquable",
     "enonce": "Développer (2x − 3)² sous la forme ax² + bx + c.",
     "champs": [
      {
       "type": "nombre",
       "label": "a",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      },
      {
       "type": "nombre",
       "label": "b",
       "valeur": -12,
       "tol": 1e-09,
       "affiche": "−12"
      },
      {
       "type": "nombre",
       "label": "c",
       "valeur": 9,
       "tol": 1e-09,
       "affiche": "9"
      }
     ],
     "correction": [
      "(a − b)² = a² − 2ab + b².",
      "(2x)² − 2 × 2x × 3 + 3² = 4x² − 12x + 9."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m0-e10",
     "titre": "Quel nombre pour 60 cm ?",
     "enonce": "Quel nombre n le capteur renvoie-t-il pour un obstacle à 60 cm ? (d = 40V − 20 et V = 5n/1023 ; n est un entier : donner l'entier le plus proche)",
     "champs": [
      {
       "type": "nombre",
       "label": "n",
       "valeur": 409,
       "tol": 1e-09,
       "affiche": "409"
      }
     ],
     "correction": [
      "60 = 40V − 20, donc V = 80 / 40 = 2 V.",
      "2 = 5n / 1023, donc n = 2 × 1023 / 5 = 409,2.",
      "Le capteur renvoie l'entier le plus proche : 409."
     ],
     "indice": "Remonte la chaîne à l'envers : d → V → n.",
     "seance": 2
    }
   ],
   "fiche": [
    "Évolution de t % : coefficient multiplicateur c = 1 + t/100 (t \u003c 0 pour une baisse).",
    "Taux d'évolution : (V_{finale} − V_{initiale}) / V_{initiale}.",
    "Évolutions successives : on multiplie les coefficients. Réciproque : 1/c.",
    "Fonction affine f(x) = ax + b : a = (f(x₂) − f(x₁)) / (x₂ − x₁), puis b avec un point.",
    "(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².",
    "Capteur : V = 5n/1023, d = 40V − 20. Loi d'Ohm : U = R × I."
   ],
   "code": [
    "can_vers_volts(n), volts_vers_distance(v), moyenne(liste)",
    "Une liste de 10 mesures bruitées : moyenne, minimum, maximum",
    "Graphique de d en fonction de n avec matplotlib",
    "Wokwi : un potentiomètre sur une entrée analogique, comparer n et V"
   ],
   "reussite": "Retrouver une fonction affine par deux points, passer d'un pourcentage à un coefficient multiplicateur sans aide.",
   "fichier": "module0.py",
   "squelette": "\"\"\"Module 0 : du capteur à la distance.\n\nFais d'abord les exercices à la main, puis écris chaque fonction.\nVérifie avec :  python -m robot_maths verifier 0\n\"\"\"\n\n\ndef can_vers_volts(n):\n    \"\"\"Nombre lu sur le capteur (entier de 0 à 1023) -> tension en volts. Formule : V = 5n/1023.\"\"\"\n    raise NotImplementedError\n\n\ndef volts_vers_distance(v):\n    \"\"\"Tension en volts -> distance en cm (la fonction affine trouvée à l'exercice 1).\"\"\"\n    raise NotImplementedError\n\n\ndef moyenne(liste):\n    \"\"\"Moyenne d'une liste de nombres, avec une boucle for (sans sum).\"\"\"\n    raise NotImplementedError\n\n\ndef minimum(liste):\n    \"\"\"Plus petite valeur de la liste, avec une boucle (sans min).\"\"\"\n    raise NotImplementedError\n\n\ndef maximum(liste):\n    \"\"\"Plus grande valeur de la liste, avec une boucle (sans max).\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # 1. Une liste de 10 mesures bruitées (tu peux utiliser random.randint(500, 520)),\n    #    puis afficher leur moyenne, leur minimum et leur maximum.\n    # 2. Le graphique de d en fonction de n avec matplotlib :\n    #    import matplotlib.pyplot as plt\n    #    plt.plot(liste_des_n, liste_des_d) ; plt.show()\n    pass\n"
  },
  {
   "n": 1,
   "titre": "Suites, la batterie du robot",
   "robot": "Décharge de la batterie",
   "chapitres": "Suites arithmétiques et géométriques, terme général, variations, sommes, limite, seuil",
   "duree": "4 jours (phase 1)",
   "exercices": [
    {
     "id": "m1-e1",
     "titre": "Modèle A : batterie vide",
     "enonce": "Modèle A : la batterie démarre à 100 % et perd 1,5 point par cycle : uₙ = 100 − 1,5n. Au bout de quel cycle la charge devient-elle négative (batterie vide) ?",
     "champs": [
      {
       "type": "nombre",
       "label": "cycle",
       "valeur": 67,
       "tol": 1e-09,
       "affiche": "67"
      }
     ],
     "correction": [
      "uₙ \u003c 0 ⇔ 100 − 1,5n \u003c 0 ⇔ n > 100 / 1,5 = 66,666…",
      "u_{66} = 1 et u_{67} = −0,5.",
      "La batterie est vide au cycle 67."
     ],
     "indice": "Résous l'inéquation, puis vérifie les deux entiers autour de la solution.",
     "seance": 1
    },
    {
     "id": "m1-e2",
     "titre": "Modèle B : charge au cycle 10",
     "enonce": "Modèle B : la batterie perd 2 % de sa charge à chaque cycle : vₙ = 100 × 0,98ⁿ. Donner le sens de variation de la suite, puis calculer v_{10}.",
     "champs": [
      {
       "type": "choix",
       "label": "sens de variation",
       "options": [
        "croissante",
        "décroissante",
        "constante"
       ],
       "bon": 1
      },
      {
       "type": "nombre",
       "label": "v_{10}",
       "valeur": 81.70728068875466,
       "unite": "%",
       "tol": 0.1,
       "affiche": "81,707…"
      }
     ],
     "correction": [
      "Suite géométrique de premier terme 100 > 0 et de raison q = 0,98.",
      "0 \u003c q \u003c 1 : la suite est décroissante.",
      "v_{10} = 100 × 0,98^{10} = 81,707… %."
     ],
     "indice": "Perdre 2 % revient à multiplier par 0,98.",
     "seance": 1
    },
    {
     "id": "m1-e3",
     "titre": "Seuil de 20 %",
     "enonce": "Dans le modèle B, à partir de quel cycle la charge passe-t-elle sous 20 % ? Écris d'abord l'algorithme de seuil à la main.",
     "champs": [
      {
       "type": "nombre",
       "label": "cycle",
       "valeur": 80,
       "tol": 1e-09,
       "affiche": "80"
      }
     ],
     "correction": [
      "Algorithme : n ← 0, v ← 100 ; tant que v ≥ 20 : n ← n + 1, v ← 0,98 × v.",
      "v_{79} = 20,270… ≥ 20 et v_{80} = 19,864… \u003c 20.",
      "Réponse : cycle 80."
     ],
     "indice": "À la calculatrice, utilise le tableau de valeurs de 100 × 0,98ⁿ autour de n = 80.",
     "seance": 1
    },
    {
     "id": "m1-e4",
     "titre": "Distance totale",
     "enonce": "Au cycle k, le robot parcourt 2k mètres. La distance totale après n cycles vaut 2 + 4 + … + 2n = n(n + 1). Calculer cette distance pour n = 20.",
     "champs": [
      {
       "type": "nombre",
       "label": "distance",
       "valeur": 420,
       "unite": "m",
       "tol": 1e-09,
       "affiche": "420"
      }
     ],
     "correction": [
      "1 + 2 + … + n = n(n + 1)/2, donc 2 + 4 + … + 2n = 2 × n(n + 1)/2 = n(n + 1).",
      "Pour n = 20 : 20 × 21 = 420 m."
     ],
     "indice": "Mets 2 en facteur dans la somme.",
     "seance": 1
    },
    {
     "id": "m1-e5",
     "titre": "Suite arithmétique",
     "enonce": "(uₙ) est arithmétique de premier terme u₀ = 5 et de raison 3. Calculer u_{20}, puis S = u₀ + u₁ + … + u_{20}.",
     "champs": [
      {
       "type": "nombre",
       "label": "u_{20}",
       "valeur": 65,
       "tol": 1e-09,
       "affiche": "65"
      },
      {
       "type": "nombre",
       "label": "S",
       "valeur": 735,
       "tol": 1e-09,
       "affiche": "735"
      }
     ],
     "correction": [
      "uₙ = u₀ + nr, donc u_{20} = 5 + 20 × 3 = 65.",
      "S = (nombre de termes) × (premier + dernier) / 2.",
      "De u₀ à u_{20} il y a 21 termes : S = 21 × (5 + 65) / 2 = 735."
     ],
     "indice": "Attention : de u₀ à u_{20}, il y a 21 termes.",
     "seance": 2
    },
    {
     "id": "m1-e6",
     "titre": "Suite géométrique",
     "enonce": "(uₙ) est géométrique de premier terme u₀ = 3 et de raison 2. Calculer u₅, puis S = u₀ + u₁ + … + u₅.",
     "champs": [
      {
       "type": "nombre",
       "label": "u₅",
       "valeur": 96,
       "tol": 1e-09,
       "affiche": "96"
      },
      {
       "type": "nombre",
       "label": "S",
       "valeur": 189,
       "tol": 1e-09,
       "affiche": "189"
      }
     ],
     "correction": [
      "uₙ = u₀ × qⁿ, donc u₅ = 3 × 2⁵ = 96.",
      "S = u₀ × (1 − q^{nombre de termes}) / (1 − q) = 3 × (1 − 2⁶) / (1 − 2) = 189."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m1-e7",
     "titre": "Reconnaître une suite",
     "enonce": "u₀ = 200 et u_{n+1} = 1,05 × uₙ. Quelle est la nature de la suite ? Calculer u₃.",
     "champs": [
      {
       "type": "choix",
       "label": "nature",
       "options": [
        "arithmétique de raison 1,05",
        "géométrique de raison 1,05",
        "ni l'une ni l'autre"
       ],
       "bon": 1
      },
      {
       "type": "nombre",
       "label": "u₃",
       "valeur": 231.52500000000003,
       "tol": 0.001,
       "affiche": "231,525"
      }
     ],
     "correction": [
      "On passe d'un terme au suivant en multipliant par 1,05 : suite géométrique.",
      "u₃ = 200 × 1,05³ = 231,525."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m1-e8",
     "titre": "Retrouver la raison",
     "enonce": "(uₙ) est arithmétique avec u₃ = 11 et u₈ = 26. Trouver la raison r et u₀.",
     "champs": [
      {
       "type": "nombre",
       "label": "r",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "u₀",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "u₈ = u₃ + 5r, donc 26 = 11 + 5r et r = 3.",
      "u₃ = u₀ + 3r, donc u₀ = 11 − 9 = 2."
     ],
     "indice": "Entre u₃ et u₈, on ajoute 5 fois la raison.",
     "seance": 2
    },
    {
     "id": "m1-e9",
     "titre": "Quel modèle se vide le plus vite ?",
     "enonce": "Au début, le modèle A (100 − 1,5n) est au-dessus du modèle B (100 × 0,98ⁿ). À partir de quel cycle n ≥ 1 le modèle A passe-t-il sous le modèle B ?",
     "champs": [
      {
       "type": "nombre",
       "label": "cycle",
       "valeur": 32,
       "tol": 1e-09,
       "affiche": "32"
      }
     ],
     "correction": [
      "Au cycle 31 : A = 53,5, B = 53,457…",
      "Au cycle 32 : A = 52, B = 52,388…",
      "Le modèle B perd beaucoup au début puis de moins en moins : A finit par passer dessous."
     ],
     "indice": "Compare les deux tableaux de valeurs à la calculatrice, de 10 en 10, puis affine.",
     "seance": 2
    },
    {
     "id": "m1-e10",
     "titre": "Limite",
     "enonce": "Que devient vₙ = 100 × 0,98ⁿ quand n devient très grand ?",
     "champs": [
      {
       "type": "choix",
       "label": "limite",
       "options": [
        "elle tend vers 0",
        "elle tend vers 100",
        "elle devient négative",
        "elle tend vers 98"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "0 \u003c 0,98 \u003c 1, donc 0,98ⁿ tend vers 0.",
      "vₙ tend vers 0 sans jamais devenir négative."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Arithmétique : u_{n+1} = uₙ + r ; uₙ = u₀ + nr ; uₙ = uₚ + (n − p)r.",
    "Géométrique : u_{n+1} = q uₙ ; uₙ = u₀ qⁿ.",
    "1 + 2 + … + n = n(n + 1)/2. Somme arithmétique : nombre de termes × (premier + dernier)/2.",
    "1 + q + … + qⁿ = (1 − q^{n+1}) / (1 − q) pour q ≠ 1.",
    "Variations : r > 0 croissante ; avec u₀ > 0, q > 1 croissante, 0 \u003c q \u003c 1 décroissante.",
    "Si 0 \u003c q \u003c 1, qⁿ tend vers 0. Seuil : boucle « tant que » sur la condition contraire."
   ],
   "code": [
    "Boucle for : les 100 premiers termes des deux modèles",
    "Boucle while : premier rang sous 20 %",
    "Graphique des deux suites sur le même repère",
    "Test : somme par boucle comparée à n(n + 1)"
   ],
   "reussite": "Reconnaître une suite arithmétique ou géométrique, écrire son terme général, utiliser un algorithme de seuil.",
   "fichier": "module1.py",
   "squelette": "\"\"\"Module 1 : la batterie du robot.\n\nVérifie avec :  python -m robot_maths verifier 1\n\"\"\"\n\n\ndef modele_a(n):\n    \"\"\"Charge (en %) au cycle n dans le modèle A : perte de 1,5 point par cycle.\"\"\"\n    raise NotImplementedError\n\n\ndef modele_b(n):\n    \"\"\"Charge (en %) au cycle n dans le modèle B : perte de 2 % de la charge par cycle.\"\"\"\n    raise NotImplementedError\n\n\ndef termes(modele, n):\n    \"\"\"Liste des n premiers termes [modele(0), ..., modele(n - 1)], avec une boucle for.\"\"\"\n    raise NotImplementedError\n\n\ndef premier_rang_sous(seuil):\n    \"\"\"Premier cycle où le modèle B passe strictement sous le seuil, avec une boucle while.\"\"\"\n    raise NotImplementedError\n\n\ndef distance_totale(n):\n    \"\"\"2 + 4 + ... + 2n, calculée avec une boucle (pas avec la formule n(n + 1)).\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Graphique des deux suites sur le même repère :\n    # import matplotlib.pyplot as plt\n    # plt.plot(termes(modele_a, 100), label=\"A\") ; plt.plot(termes(modele_b, 100), label=\"B\")\n    # plt.legend() ; plt.show()\n    pass\n"
  },
  {
   "n": 2,
   "titre": "Second degré, freinage et trajectoire",
   "robot": "Distance de freinage, lancer d'une balle",
   "chapitres": "Formes développée, canonique et factorisée, discriminant, racines, signe, sommet",
   "duree": "5 jours (phase 1)",
   "exercices": [
    {
     "id": "m2-e1",
     "titre": "Vitesse maximale avant l'obstacle",
     "enonce": "La distance d'arrêt vaut d(v) = 0,1v + 0,5v². Un obstacle est à 2 m. Résoudre 0,5v² + 0,1v − 2 ≤ 0 : donner Δ puis la vitesse maximale (v > 0).",
     "champs": [
      {
       "type": "nombre",
       "label": "Δ",
       "valeur": 4.01,
       "tol": 1e-06,
       "affiche": "4,01"
      },
      {
       "type": "nombre",
       "label": "v max",
       "valeur": 1.9024984394500786,
       "unite": "m/s",
       "tol": 0.006,
       "affiche": "1,902…"
      }
     ],
     "correction": [
      "Δ = b² − 4ac = 0,1² − 4 × 0,5 × (−2) = 4,01.",
      "Racines : (−0,1 ± √4,01) / 1. La racine positive vaut 1,902…",
      "Le trinôme est négatif entre ses racines (a > 0) : v ≤ 1,902… m/s."
     ],
     "indice": "Attention au signe de c : c = −2.",
     "seance": 1
    },
    {
     "id": "m2-e2",
     "titre": "Forme canonique de la trajectoire",
     "enonce": "La balle a pour hauteur h(t) = −5t² + 6t + 1. Écrire h(t) = −5(t − α)² + β.",
     "champs": [
      {
       "type": "nombre",
       "label": "α",
       "valeur": 0.6,
       "tol": 1e-06,
       "affiche": "0,6"
      },
      {
       "type": "nombre",
       "label": "β",
       "valeur": 2.8,
       "tol": 1e-06,
       "affiche": "2,8"
      }
     ],
     "correction": [
      "α = −b / (2a) = −6 / (−10) = 0,6.",
      "β = h(0,6) = −5 × 0,36 + 3,6 + 1 = 2,8.",
      "Hauteur maximale 2,8 m, atteinte à t = 0,6 s."
     ],
     "indice": "α = −b/(2a), puis β = h(α).",
     "seance": 1
    },
    {
     "id": "m2-e3",
     "titre": "Retour au sol",
     "enonce": "Quand la balle h(t) = −5t² + 6t + 1 touche-t-elle le sol ? Donner Δ et t (t > 0).",
     "champs": [
      {
       "type": "nombre",
       "label": "Δ",
       "valeur": 56,
       "tol": 1e-09,
       "affiche": "56"
      },
      {
       "type": "nombre",
       "label": "t",
       "valeur": 1.348331477354788,
       "unite": "s",
       "tol": 0.006,
       "affiche": "1,348…"
      }
     ],
     "correction": [
      "Δ = 6² − 4 × (−5) × 1 = 56.",
      "t = (−6 − √56) / (−10) = (6 + √56) / 10 = 1,348… s.",
      "L'autre racine, −0,148…, est négative : on l'écarte."
     ],
     "indice": "Résous h(t) = 0 et garde la solution positive.",
     "seance": 1
    },
    {
     "id": "m2-e4",
     "titre": "Factoriser et résoudre",
     "enonce": "Factoriser x² − 5x + 6, puis résoudre x² − 5x + 6 \u003c 0. La solution est un intervalle : donner ses bornes.",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite racine",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "plus grande racine",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "choix",
       "label": "solution",
       "options": [
        "]2 ; 3[",
        "[2 ; 3]",
        "]−∞ ; 2[ ∪ ]3 ; +∞["
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Δ = 25 − 24 = 1, racines (5 ± 1)/2 : 2 et 3.",
      "x² − 5x + 6 = (x − 2)(x − 3).",
      "a = 1 > 0 : le trinôme est négatif entre les racines, bornes exclues (inégalité stricte)."
     ],
     "indice": "Signe de a à l'extérieur des racines, signe contraire entre elles.",
     "seance": 1
    },
    {
     "id": "m2-e5",
     "titre": "Équation à deux solutions",
     "enonce": "Résoudre 2x² − 3x − 2 = 0.",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite solution",
       "valeur": -0.5,
       "tol": 1e-06,
       "affiche": "−0,5"
      },
      {
       "type": "nombre",
       "label": "plus grande solution",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "Δ = 9 + 16 = 25.",
      "x = (3 − 5)/4 = −0,5 ou x = (3 + 5)/4 = 2."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m2-e6",
     "titre": "Discriminant négatif",
     "enonce": "Combien de solutions réelles a l'équation x² + 2x + 5 = 0 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "Δ",
       "valeur": -16,
       "tol": 1e-09,
       "affiche": "−16"
      },
      {
       "type": "nombre",
       "label": "nombre de solutions",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      }
     ],
     "correction": [
      "Δ = 4 − 20 = −16 \u003c 0 : aucune solution réelle.",
      "Le trinôme garde le signe de a = 1 : il est toujours positif."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m2-e7",
     "titre": "Forme canonique",
     "enonce": "Écrire x² − 6x + 11 sous la forme (x − α)² + β.",
     "champs": [
      {
       "type": "nombre",
       "label": "α",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "β",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "x² − 6x = (x − 3)² − 9.",
      "x² − 6x + 11 = (x − 3)² − 9 + 11 = (x − 3)² + 2."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m2-e8",
     "titre": "Factoriser sans Δ",
     "enonce": "Factoriser 3x² − 12 et donner ses racines.",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite racine",
       "valeur": -2,
       "tol": 1e-09,
       "affiche": "−2"
      },
      {
       "type": "nombre",
       "label": "plus grande racine",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "3x² − 12 = 3(x² − 4) = 3(x − 2)(x + 2).",
      "Racines : −2 et 2."
     ],
     "indice": "Mets 3 en facteur, puis reconnais a² − b².",
     "seance": 2
    },
    {
     "id": "m2-e9",
     "titre": "Signe d'un trinôme",
     "enonce": "Sur quel ensemble a-t-on −x² + 4x − 3 ≥ 0 ?",
     "champs": [
      {
       "type": "choix",
       "label": "ensemble",
       "options": [
        "[1 ; 3]",
        "]1 ; 3[",
        "]−∞ ; 1] ∪ [3 ; +∞[",
        "ℝ"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Δ = 16 − 12 = 4, racines (−4 ± 2)/(−2) : 1 et 3.",
      "a = −1 \u003c 0 : le trinôme est positif entre les racines.",
      "Inégalité large : bornes comprises, [1 ; 3]."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m2-e10",
     "titre": "Distance d'arrêt",
     "enonce": "Avec d(v) = 0,1v + 0,5v², quelle distance faut-il au robot pour s'arrêter à 3 m/s ?",
     "champs": [
      {
       "type": "nombre",
       "label": "d(3)",
       "valeur": 4.8,
       "tol": 1e-06,
       "unite": "m",
       "affiche": "4,8"
      }
     ],
     "correction": [
      "d(3) = 0,3 + 0,5 × 9 = 0,3 + 4,5 = 4,8 m.",
      "À 3 m/s, il faut plus du double de la distance d'arrêt à 2 m/s (2,2 m)."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Δ = b² − 4ac.",
    "Δ > 0 : x = (−b ± √Δ)/(2a) ; Δ = 0 : x = −b/(2a) ; Δ \u003c 0 : pas de racine réelle.",
    "Forme canonique a(x − α)² + β avec α = −b/(2a) et β = f(α). Sommet S(α ; β).",
    "Forme factorisée a(x − x₁)(x − x₂).",
    "Signe : celui de a à l'extérieur des racines, le contraire entre elles.",
    "Inégalité stricte : bornes exclues ; large : bornes comprises."
   ],
   "code": [
    "racines(a, b, c) avec les trois cas Δ \u003c 0, Δ = 0, Δ > 0",
    "Balayage pour la vitesse maximale, comparé au calcul",
    "Courbe de h(t) avec son sommet marqué"
   ],
   "reussite": "Passer d'une forme à l'autre, résoudre équation et inéquation du second degré sans aide.",
   "fichier": "module2.py",
   "squelette": "\"\"\"Module 2 : freinage et trajectoire.\n\nVérifie avec :  python -m robot_maths verifier 2\n\"\"\"\nimport math\n\n\ndef racines(a, b, c):\n    \"\"\"Liste des racines de ax² + bx + c (a non nul), triées dans l'ordre croissant.\n\n    Trois cas : Δ \u003c 0 -> [], Δ = 0 -> [x0], Δ > 0 -> [x1, x2].\n    \"\"\"\n    raise NotImplementedError\n\n\ndef distance_arret(v):\n    \"\"\"d(v) = 0,1v + 0,5v².\"\"\"\n    return 0.1 * v + 0.5 * v ** 2\n\n\ndef vitesse_max_balayage(obstacle, pas):\n    \"\"\"Plus grande vitesse v = 0, pas, 2*pas, ... telle que distance_arret(v) \u003c= obstacle.\n\n    À comparer avec la vitesse trouvée à la main.\n    \"\"\"\n    raise NotImplementedError\n\n\ndef hauteur(t):\n    \"\"\"Hauteur de la balle : h(t) = −5t² + 6t + 1.\"\"\"\n    raise NotImplementedError\n\n\ndef sommet(a, b, c):\n    \"\"\"Coordonnées (α, β) du sommet de la parabole y = ax² + bx + c.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Courbe de h(t) pour t entre 0 et le retour au sol, avec le sommet marqué :\n    # plt.plot(ts, hs) ; plt.plot(alpha, beta, \"o\") ; plt.show()\n    pass\n"
  },
  {
   "n": 3,
   "titre": "Dérivation, vitesse et optimisation",
   "robot": "Vitesse et consommation minimale",
   "chapitres": "Taux de variation, nombre dérivé, tangente, dérivées usuelles, variations, extremums",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m3-e1",
     "titre": "Vitesse et variations",
     "enonce": "La position du robot vaut x(t) = t³ − 6t² + 9t sur [0 ; 4]. Calculer x'(t), ses racines, puis x(1) et x(3).",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite racine de x'",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "plus grande racine de x'",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "x(1)",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      },
      {
       "type": "nombre",
       "label": "x(3)",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      },
      {
       "type": "choix",
       "label": "sur [1 ; 3], x est",
       "options": [
        "croissante",
        "décroissante"
       ],
       "bon": 1
      }
     ],
     "correction": [
      "x'(t) = 3t² − 12t + 9 = 3(t² − 4t + 3) = 3(t − 1)(t − 3).",
      "x' > 0 sur [0 ; 1[ et ]3 ; 4], x' \u003c 0 sur ]1 ; 3[.",
      "x(0) = 0, x(1) = 4, x(3) = 0, x(4) = 4.",
      "Le robot avance jusqu'à 4 m, recule jusqu'à 0, puis repart."
     ],
     "indice": "Factorise x'(t) par 3, puis cherche les racines du trinôme.",
     "seance": 1
    },
    {
     "id": "m3-e2",
     "titre": "Tangente en t = 2",
     "enonce": "Pour x(t) = t³ − 6t² + 9t, donner l'équation de la tangente en t = 2 sous la forme y = mt + p.",
     "champs": [
      {
       "type": "nombre",
       "label": "m",
       "valeur": -3,
       "tol": 1e-09,
       "affiche": "−3"
      },
      {
       "type": "nombre",
       "label": "p",
       "valeur": 8,
       "tol": 1e-09,
       "affiche": "8"
      }
     ],
     "correction": [
      "x(2) = 8 − 24 + 18 = 2 et x'(2) = 12 − 24 + 9 = −3.",
      "y = x'(2)(t − 2) + x(2) = −3(t − 2) + 2 = −3t + 8."
     ],
     "indice": "y = f'(a)(x − a) + f(a).",
     "seance": 1
    },
    {
     "id": "m3-e3",
     "titre": "Consommation minimale",
     "enonce": "Pour parcourir 10 m à la vitesse v, le robot consomme E(v) = 20/v + 5v (en J). Pour quelle vitesse la consommation est-elle minimale ? Que vaut-elle ?",
     "champs": [
      {
       "type": "nombre",
       "label": "v",
       "valeur": 2,
       "unite": "m/s",
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "E minimale",
       "valeur": 20,
       "unite": "J",
       "tol": 1e-09,
       "affiche": "20"
      }
     ],
     "correction": [
      "E'(v) = −20/v² + 5.",
      "E'(v) = 0 ⇔ v² = 4 ⇔ v = 2 (v > 0).",
      "E' \u003c 0 avant 2, E' > 0 après : minimum en v = 2.",
      "E(2) = 10 + 10 = 20 J."
     ],
     "indice": "La dérivée de 1/v est −1/v².",
     "seance": 1
    },
    {
     "id": "m3-e4",
     "titre": "Nombre dérivé d'un polynôme",
     "enonce": "f(x) = 4x³ − 2x² + x − 7. Calculer f'(1).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(1)",
       "valeur": 9,
       "tol": 1e-09,
       "affiche": "9"
      }
     ],
     "correction": [
      "f'(x) = 12x² − 4x + 1.",
      "f'(1) = 12 − 4 + 1 = 9."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m3-e5",
     "titre": "Taux de variation",
     "enonce": "Calculer le taux de variation de f(x) = x² entre 1 et 3.",
     "champs": [
      {
       "type": "nombre",
       "label": "taux",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      }
     ],
     "correction": [
      "(f(3) − f(1)) / (3 − 1) = (9 − 1) / 2 = 4.",
      "C'est la pente de la corde, pas encore le nombre dérivé."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m3-e6",
     "titre": "Dérivée d'un produit",
     "enonce": "f(x) = (2x + 1)(x − 3). Calculer f'(0).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(0)",
       "valeur": -5,
       "tol": 1e-09,
       "affiche": "−5"
      }
     ],
     "correction": [
      "(uv)' = u'v + uv' : f'(x) = 2(x − 3) + (2x + 1) × 1 = 4x − 5.",
      "f'(0) = −5.",
      "Contrôle : f(x) = 2x² − 5x − 3, f'(x) = 4x − 5."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m3-e7",
     "titre": "Dérivée d'un quotient",
     "enonce": "g(x) = (x + 1)/(x − 2) pour x ≠ 2. Calculer g'(3).",
     "champs": [
      {
       "type": "nombre",
       "label": "g'(3)",
       "valeur": -3,
       "tol": 1e-09,
       "affiche": "−3"
      }
     ],
     "correction": [
      "(u/v)' = (u'v − uv')/v².",
      "g'(x) = ((x − 2) − (x + 1)) / (x − 2)² = −3/(x − 2)².",
      "g'(3) = −3/1 = −3."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m3-e8",
     "titre": "Optimiser un rectangle",
     "enonce": "Un enclos rectangulaire pour le robot a un périmètre de 20 m. Une largeur vaut x. Pour quel x l'aire est-elle maximale ? Que vaut-elle ?",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 5,
       "unite": "m",
       "tol": 1e-09,
       "affiche": "5"
      },
      {
       "type": "nombre",
       "label": "aire",
       "valeur": 25,
       "unite": "m²",
       "tol": 1e-09,
       "affiche": "25"
      }
     ],
     "correction": [
      "L'autre côté vaut 10 − x, l'aire A(x) = x(10 − x) = 10x − x².",
      "A'(x) = 10 − 2x, nul en x = 5, positif avant, négatif après.",
      "A(5) = 25 m² : le carré est le meilleur rectangle."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m3-e9",
     "titre": "Racine carrée",
     "enonce": "f(x) = √x. Calculer f'(4).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(4)",
       "valeur": 0.25,
       "tol": 1e-06,
       "affiche": "0,25"
      }
     ],
     "correction": [
      "(√x)' = 1/(2√x).",
      "f'(4) = 1/(2 × 2) = 0,25."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m3-e10",
     "titre": "Extremums locaux",
     "enonce": "f(x) = x³ − 3x. Donner son maximum local et son minimum local.",
     "champs": [
      {
       "type": "nombre",
       "label": "x du maximum",
       "valeur": -1,
       "tol": 1e-09,
       "affiche": "−1"
      },
      {
       "type": "nombre",
       "label": "valeur du maximum",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "x du minimum",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "valeur du minimum",
       "valeur": -2,
       "tol": 1e-09,
       "affiche": "−2"
      }
     ],
     "correction": [
      "f'(x) = 3x² − 3 = 3(x − 1)(x + 1).",
      "f' > 0, puis \u003c 0 entre −1 et 1, puis > 0.",
      "f(−1) = −1 + 3 = 2 (maximum local), f(1) = 1 − 3 = −2 (minimum local)."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Taux de variation entre a et a + h : (f(a + h) − f(a))/h ; nombre dérivé : sa limite quand h → 0.",
    "Tangente en a : y = f'(a)(x − a) + f(a).",
    "(xⁿ)' = n xⁿ⁻¹ ; (1/x)' = −1/x² ; (√x)' = 1/(2√x).",
    "(u + v)' = u' + v' ; (ku)' = ku' ; (uv)' = u'v + uv' ; (u/v)' = (u'v − uv')/v².",
    "f' > 0 sur un intervalle : f croissante ; f' \u003c 0 : décroissante.",
    "Extremum local en a si f' s'annule en changeant de signe."
   ],
   "code": [
    "Taux d'accroissement avec h = 0,001, comparé à la dérivée exacte",
    "Balayage de v entre 0,5 et 5 pour le minimum de E",
    "Courbe de x avec sa tangente en t = 2"
   ],
   "reussite": "Dériver, dresser un tableau de variations, conduire une optimisation de bout en bout.",
   "fichier": "module3.py",
   "squelette": "\"\"\"Module 3 : vitesse et optimisation.\n\nVérifie avec :  python -m robot_maths verifier 3\n\"\"\"\n\n\ndef position(t):\n    \"\"\"x(t) = t³ − 6t² + 9t.\"\"\"\n    raise NotImplementedError\n\n\ndef vitesse(t):\n    \"\"\"x'(t), la dérivée calculée à la main.\"\"\"\n    raise NotImplementedError\n\n\ndef taux(f, a, h):\n    \"\"\"Taux d'accroissement (f(a + h) − f(a)) / h.\"\"\"\n    raise NotImplementedError\n\n\ndef energie(v):\n    \"\"\"E(v) = 20/v + 5v.\"\"\"\n    raise NotImplementedError\n\n\ndef minimum_balayage(f, debut, fin, pas):\n    \"\"\"Parcourt x = debut, debut + pas, ... jusqu'à fin et renvoie (x, f(x)) pour le plus petit f(x).\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # 1. Comparer taux(position, 2, 0.001) et vitesse(2).\n    # 2. Tracer x(t) sur [0 ; 4] et sa tangente en t = 2 : y = vitesse(2) * (t - 2) + position(2).\n    pass\n"
  },
  {
   "n": 4,
   "titre": "Exponentielle, charge d'un condensateur",
   "robot": "Charge d'un condensateur",
   "chapitres": "exp définie par f' = f et f(0) = 1, propriétés, nombre e, variations",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m4-e1",
     "titre": "Charge du condensateur",
     "enonce": "Avec τ = 1 s, la tension vaut u(t) = 5(1 − e^{−t}). Calculer u(1) et u(3).",
     "champs": [
      {
       "type": "nombre",
       "label": "u(1)",
       "valeur": 3.1606027941427883,
       "unite": "V",
       "tol": 0.006,
       "affiche": "3,160…"
      },
      {
       "type": "nombre",
       "label": "u(3)",
       "valeur": 4.75106465816068,
       "unite": "V",
       "tol": 0.006,
       "affiche": "4,751…"
      }
     ],
     "correction": [
      "u(1) = 5(1 − e^{−1}) = 3,160… V, soit 63,2… % de 5 V.",
      "u(3) = 5(1 − e^{−3}) = 4,751… V : le condensateur est presque chargé."
     ],
     "indice": "Calculatrice : touche e^x avec −1, puis −3.",
     "seance": 1
    },
    {
     "id": "m4-e2",
     "titre": "Variations de la charge",
     "enonce": "Étudier u(t) = 5(1 − e^{−t}) : calculer u'(0), donner son sens de variation et la valeur dont elle se rapproche.",
     "champs": [
      {
       "type": "nombre",
       "label": "u'(0)",
       "valeur": 5,
       "tol": 1e-09,
       "affiche": "5"
      },
      {
       "type": "choix",
       "label": "u est",
       "options": [
        "croissante",
        "décroissante",
        "ni l'une ni l'autre"
       ],
       "bon": 0
      },
      {
       "type": "nombre",
       "label": "valeur limite",
       "valeur": 5,
       "unite": "V",
       "tol": 1e-09,
       "affiche": "5"
      }
     ],
     "correction": [
      "u'(t) = 5e^{−t} (la dérivée de e^{−t} est −e^{−t}).",
      "u'(t) > 0 : u est croissante. u'(0) = 5.",
      "e^{−t} tend vers 0, donc u(t) se rapproche de 5 V sans l'atteindre."
     ],
     "indice": "(e^{kt})' = k e^{kt}.",
     "seance": 1
    },
    {
     "id": "m4-e3",
     "titre": "Calcul avec exp",
     "enonce": "Simplifier A = (e^{2x} × e^{−x}) / eˣ, puis résoudre e^{2x} = e^{x+3}.",
     "champs": [
      {
       "type": "nombre",
       "label": "A",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "x",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "e^{2x} × e^{−x} = e^{2x − x} = eˣ, donc A = eˣ / eˣ = 1.",
      "eᵃ = eᵇ ⇔ a = b : 2x = x + 3, donc x = 3."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m4-e4",
     "titre": "Exposants",
     "enonce": "Écrire e⁵ × e^{−2} / e sous la forme eᵏ. Donner k.",
     "champs": [
      {
       "type": "nombre",
       "label": "k",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "e⁵ × e^{−2} = e³.",
      "e³ / e¹ = e²."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m4-e5",
     "titre": "Dérivée de e^{kx}",
     "enonce": "f(x) = 3e^{2x}. Calculer f'(0).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(0)",
       "valeur": 6,
       "tol": 1e-09,
       "affiche": "6"
      }
     ],
     "correction": [
      "f'(x) = 3 × 2e^{2x} = 6e^{2x}.",
      "f'(0) = 6 × 1 = 6."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m4-e6",
     "titre": "Minimum de x eˣ",
     "enonce": "f(x) = x eˣ. Calculer f'(0) puis la valeur minimale de f.",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(0)",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "x du minimum",
       "valeur": -1,
       "tol": 1e-09,
       "affiche": "−1"
      },
      {
       "type": "nombre",
       "label": "minimum",
       "valeur": -0.36787944117144233,
       "tol": 0.002,
       "affiche": "−0,367…"
      }
     ],
     "correction": [
      "f'(x) = eˣ + x eˣ = (1 + x)eˣ. f'(0) = 1.",
      "eˣ > 0, donc f' a le signe de 1 + x : négative avant −1, positive après.",
      "Minimum f(−1) = −e^{−1} = −0,367…"
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m4-e7",
     "titre": "Équation avec exp et trinôme",
     "enonce": "Résoudre e^{x²} = e^{4x − 3}.",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite solution",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "plus grande solution",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "x² = 4x − 3 ⇔ x² − 4x + 3 = 0.",
      "Δ = 4, solutions 1 et 3."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m4-e8",
     "titre": "Inéquation",
     "enonce": "Résoudre e^{2x − 1} > 1.",
     "champs": [
      {
       "type": "nombre",
       "label": "borne",
       "valeur": 0.5,
       "tol": 1e-06,
       "affiche": "0,5"
      },
      {
       "type": "choix",
       "label": "solution",
       "options": [
        "x > 0,5",
        "x \u003c 0,5",
        "x > 1"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "1 = e⁰ et exp est strictement croissante : 2x − 1 > 0.",
      "x > 0,5."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m4-e9",
     "titre": "Décroissance exponentielle",
     "enonce": "Le signal d'une balise décroît : f(t) = 100e^{−0,2t}. Calculer f(5).",
     "champs": [
      {
       "type": "nombre",
       "label": "f(5)",
       "valeur": 36.787944117144235,
       "tol": 0.01,
       "affiche": "36,787…"
      }
     ],
     "correction": [
      "f(5) = 100e^{−1} = 36,787…",
      "Le signal a perdu environ 63 % de sa valeur."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m4-e10",
     "titre": "Constante de temps",
     "enonce": "Avec R = 22 kΩ et C = 47 µF, calculer τ = R × C en secondes.",
     "champs": [
      {
       "type": "nombre",
       "label": "τ",
       "valeur": 1.034,
       "tol": 0.002,
       "unite": "s",
       "affiche": "1,034"
      }
     ],
     "correction": [
      "22 kΩ = 22 000 Ω et 47 µF = 0,000 047 F.",
      "τ = 22 000 × 0,000 047 = 1,034 s."
     ],
     "indice": "k = 10³, µ = 10^{−6}.",
     "seance": 2
    }
   ],
   "fiche": [
    "exp' = exp, exp(0) = 1, eˣ > 0 pour tout x. e = e¹ = 2,718…",
    "e^{a+b} = eᵃ eᵇ ; e^{−a} = 1/eᵃ ; e^{a−b} = eᵃ/eᵇ ; (eᵃ)ⁿ = e^{na}.",
    "eᵃ = eᵇ ⇔ a = b ; eᵃ \u003c eᵇ ⇔ a \u003c b.",
    "(e^{kx})' = k e^{kx} ; (e^{ax+b})' = a e^{ax+b}.",
    "e^{−kt} (k > 0) décroît vers 0 ; a(1 − e^{−kt}) croît vers a.",
    "Circuit RC : τ = R × C ; u(τ) = 63 % de la tension finale."
   ],
   "code": [
    "Tracé de u(t) pour t de 0 à 5 s avec math.exp",
    "Balayage au pas de 0,01 : premier instant où u dépasse 4,5 V",
    "Tinkercad : circuit RC, relever u à t = 1 s"
   ],
   "reussite": "Appliquer les propriétés de exp, étudier une fonction a(1 − e^{−kt}).",
   "fichier": "module4.py",
   "squelette": "\"\"\"Module 4 : charge d'un condensateur.\n\nVérifie avec :  python -m robot_maths verifier 4\n\"\"\"\nimport math\n\n\ndef tension(t):\n    \"\"\"u(t) = 5(1 − e^(−t)), avec math.exp.\"\"\"\n    raise NotImplementedError\n\n\ndef premier_instant(seuil, pas):\n    \"\"\"Premier t = 0, pas, 2*pas, ... tel que tension(t) > seuil.\n\n    Conseil : calcule t = k * pas plutôt que d'ajouter pas à chaque tour (erreurs d'arrondi).\n    \"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Tracer u(t) pour t de 0 à 5 s, avec la droite horizontale u = 5.\n    pass\n"
  },
  {
   "n": 5,
   "titre": "Trigonométrie, cap et signal",
   "robot": "Cap du robot, signal sinusoïdal",
   "chapitres": "Cercle trigonométrique, radian, cosinus et sinus, valeurs remarquables, périodicité",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m5-e1",
     "titre": "Degrés en radians",
     "enonce": "Convertir 45° et 150° en radians. (Tu peux taper pi/4 ou 0,785.)",
     "champs": [
      {
       "type": "nombre",
       "label": "45°",
       "valeur": 0.7853981633974483,
       "tol": 0.005,
       "unite": "rad",
       "affiche": "0,785…"
      },
      {
       "type": "nombre",
       "label": "150°",
       "valeur": 2.6179938779914944,
       "tol": 0.005,
       "unite": "rad",
       "affiche": "2,617…"
      }
     ],
     "correction": [
      "180° = π rad, donc x° = x × π / 180 rad.",
      "45° = π/4 rad ; 150° = 150π/180 = 5π/6 rad."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m5-e2",
     "titre": "Avancer au cap π/4",
     "enonce": "Au cap π/4, le robot avance de 2 m. De combien changent x et y ?",
     "champs": [
      {
       "type": "nombre",
       "label": "Δx",
       "valeur": 1.4142135623730951,
       "unite": "m",
       "tol": 0.006,
       "affiche": "1,414…"
      },
      {
       "type": "nombre",
       "label": "Δy",
       "valeur": 1.414213562373095,
       "unite": "m",
       "tol": 0.006,
       "affiche": "1,414…"
      }
     ],
     "correction": [
      "Δx = d cos θ, Δy = d sin θ.",
      "cos(π/4) = sin(π/4) = √2/2, donc Δx = Δy = √2 = 1,414… m."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m5-e3",
     "titre": "Équations trigonométriques",
     "enonce": "Résoudre sin x = 1/2 puis cos x = −√2/2 sur [0 ; 2π]. Donner les solutions dans l'ordre croissant.",
     "champs": [
      {
       "type": "nombre",
       "label": "sin : 1ʳᵉ solution",
       "valeur": 0.5235987755982988,
       "tol": 0.005,
       "affiche": "0,523…"
      },
      {
       "type": "nombre",
       "label": "sin : 2ᵉ solution",
       "valeur": 2.6179938779914944,
       "tol": 0.005,
       "affiche": "2,617…"
      },
      {
       "type": "nombre",
       "label": "cos : 1ʳᵉ solution",
       "valeur": 2.356194490192345,
       "tol": 0.005,
       "affiche": "2,356…"
      },
      {
       "type": "nombre",
       "label": "cos : 2ᵉ solution",
       "valeur": 3.9269908169872414,
       "tol": 0.005,
       "affiche": "3,926…"
      }
     ],
     "correction": [
      "sin x = 1/2 : x = π/6 ou x = π − π/6 = 5π/6.",
      "cos x = −√2/2 : x = 3π/4 ou x = 2π − 3π/4 = 5π/4."
     ],
     "indice": "Place les points sur le cercle : deux angles ont le même sinus (symétrie par l'axe vertical).",
     "seance": 1
    },
    {
     "id": "m5-e4",
     "titre": "Périodicité",
     "enonce": "Calculer sin(13π/6).",
     "champs": [
      {
       "type": "nombre",
       "label": "sin(13π/6)",
       "valeur": 0.5,
       "tol": 1e-06,
       "affiche": "0,5"
      }
     ],
     "correction": [
      "13π/6 = 12π/6 + π/6 = 2π + π/6.",
      "sin est 2π-périodique : sin(13π/6) = sin(π/6) = 1/2."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m5-e5",
     "titre": "Signal sinusoïdal",
     "enonce": "s(t) = 2,5 + 2,5 sin(2π × 50 × t). Donner la période, la valeur minimale et la valeur maximale.",
     "champs": [
      {
       "type": "nombre",
       "label": "T",
       "valeur": 0.02,
       "tol": 1e-06,
       "unite": "s",
       "affiche": "0,02"
      },
      {
       "type": "nombre",
       "label": "minimum",
       "valeur": 0,
       "unite": "V",
       "tol": 1e-09,
       "affiche": "0"
      },
      {
       "type": "nombre",
       "label": "maximum",
       "valeur": 5,
       "unite": "V",
       "tol": 1e-09,
       "affiche": "5"
      }
     ],
     "correction": [
      "Fréquence 50 Hz, donc T = 1/50 = 0,02 s.",
      "sin varie entre −1 et 1 : s varie entre 2,5 − 2,5 = 0 et 2,5 + 2,5 = 5 V."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m5-e6",
     "titre": "Valeurs remarquables",
     "enonce": "Calculer cos(2π/3) et sin(−π/4).",
     "champs": [
      {
       "type": "nombre",
       "label": "cos(2π/3)",
       "valeur": -0.5,
       "tol": 1e-06,
       "affiche": "−0,5"
      },
      {
       "type": "nombre",
       "label": "sin(−π/4)",
       "valeur": -0.7071067811865476,
       "tol": 0.002,
       "affiche": "−0,707…"
      }
     ],
     "correction": [
      "2π/3 = π − π/3 : cos(2π/3) = −cos(π/3) = −1/2.",
      "sin est impaire : sin(−π/4) = −sin(π/4) = −√2/2 = −0,707…"
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m5-e7",
     "titre": "Radians en degrés",
     "enonce": "Convertir 3π/2 rad en degrés.",
     "champs": [
      {
       "type": "nombre",
       "label": "angle",
       "valeur": 270,
       "unite": "°",
       "tol": 1e-09,
       "affiche": "270"
      }
     ],
     "correction": [
      "π rad = 180°, donc 3π/2 rad = 3 × 180 / 2 = 270°."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m5-e8",
     "titre": "Avancer au cap π/3",
     "enonce": "Au cap π/3, le robot avance de 4 m. Calculer Δx et Δy.",
     "champs": [
      {
       "type": "nombre",
       "label": "Δx",
       "valeur": 2.0000000000000004,
       "tol": 1e-06,
       "unite": "m",
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "Δy",
       "valeur": 3.4641016151377544,
       "unite": "m",
       "tol": 0.006,
       "affiche": "3,464…"
      }
     ],
     "correction": [
      "cos(π/3) = 1/2, sin(π/3) = √3/2.",
      "Δx = 4 × 1/2 = 2 m ; Δy = 4 × √3/2 = 2√3 = 3,464… m."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m5-e9",
     "titre": "Cosinus nul",
     "enonce": "Résoudre cos x = 0 sur [0 ; 2π[.",
     "champs": [
      {
       "type": "nombre",
       "label": "1ʳᵉ solution",
       "valeur": 1.5707963267948966,
       "tol": 0.005,
       "affiche": "1,570…"
      },
      {
       "type": "nombre",
       "label": "2ᵉ solution",
       "valeur": 4.71238898038469,
       "tol": 0.005,
       "affiche": "4,712…"
      }
     ],
     "correction": [
      "Le cosinus est l'abscisse du point du cercle : nulle en haut et en bas.",
      "x = π/2 ou x = 3π/2."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m5-e10",
     "titre": "Parité",
     "enonce": "Pour tout réel x, cos(−x) = cos x et sin(−x) = −sin x. Que peut-on en dire ?",
     "champs": [
      {
       "type": "choix",
       "label": "conclusion",
       "options": [
        "cos est paire, sin est impaire",
        "cos est impaire, sin est paire",
        "les deux sont paires"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "f paire : f(−x) = f(x), courbe symétrique par rapport à l'axe des ordonnées.",
      "f impaire : f(−x) = −f(x), courbe symétrique par rapport à l'origine."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m5-e11",
     "titre": "Du cosinus au sinus",
     "enonce": "x est dans [0 ; π/2] et cos x = 0,6. Calculer sin x.",
     "champs": [
      {
       "type": "nombre",
       "label": "sin x",
       "valeur": 0.8,
       "tol": 1e-06,
       "affiche": "0,8"
      }
     ],
     "correction": [
      "cos²x + sin²x = 1, donc sin²x = 1 − 0,36 = 0,64.",
      "x est dans [0 ; π/2] : sin x ≥ 0, donc sin x = 0,8."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "π rad = 180° : x° = xπ/180 rad.",
    "cos 0 = 1 ; cos(π/6) = √3/2 ; cos(π/4) = √2/2 ; cos(π/3) = 1/2 ; cos(π/2) = 0.",
    "sin 0 = 0 ; sin(π/6) = 1/2 ; sin(π/4) = √2/2 ; sin(π/3) = √3/2 ; sin(π/2) = 1.",
    "cos²x + sin²x = 1. cos(−x) = cos x (paire), sin(−x) = −sin x (impaire).",
    "Période 2π : cos(x + 2π) = cos x. cos(π − x) = −cos x, sin(π − x) = sin x.",
    "Déplacement au cap θ : Δx = d cos θ, Δy = d sin θ. Signal de fréquence f : T = 1/f."
   ],
   "code": [
    "avancer(position, cap, d)",
    "Parcours carré : caps 0, π/2, π, 3π/2 avec d = 1, retour au départ",
    "Tracé de s(t) sur 0,06 s, lecture de la période"
   ],
   "reussite": "Placer les valeurs remarquables sur le cercle, résoudre une équation trigonométrique simple.",
   "fichier": "module5.py",
   "squelette": "\"\"\"Module 5 : cap du robot et signal sinusoïdal.\n\nVérifie avec :  python -m robot_maths verifier 5\n\"\"\"\nimport math\n\n\ndef deg_vers_rad(angle):\n    \"\"\"Angle en degrés -> angle en radians.\"\"\"\n    raise NotImplementedError\n\n\ndef avancer(position, cap, d):\n    \"\"\"Nouvelle position (x, y) après un déplacement de longueur d au cap donné (en radians).\"\"\"\n    raise NotImplementedError\n\n\ndef parcours_carre():\n    \"\"\"Part de (0, 0) et avance de 1 aux caps 0, π/2, π, 3π/2. Renvoie la position finale.\"\"\"\n    raise NotImplementedError\n\n\ndef signal(t):\n    \"\"\"s(t) = 2,5 + 2,5 sin(2π × 50 × t).\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # 1. Afficher parcours_carre() : est-ce exactement (0, 0) ? Pourquoi ?\n    # 2. Tracer s(t) sur 0,06 s et lire la période sur le graphique.\n    pass\n"
  },
  {
   "n": 6,
   "titre": "Vecteurs et produit scalaire",
   "robot": "Direction vers une cible, triangulation",
   "chapitres": "Colinéarité, produit scalaire (normes et angle, coordonnées), orthogonalité, Al-Kashi",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m6-e1",
     "titre": "Angle vers la cible",
     "enonce": "Le robot est en A(1 ; 2), sa cible est B(5 ; 5) et son cap est u(1 ; 0). Calculer les coordonnées de AB, sa norme, puis l'angle entre u et AB en degrés.",
     "champs": [
      {
       "type": "nombre",
       "label": "x de AB",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      },
      {
       "type": "nombre",
       "label": "y de AB",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "‖AB‖",
       "valeur": 5,
       "tol": 1e-09,
       "affiche": "5"
      },
      {
       "type": "nombre",
       "label": "angle",
       "valeur": 36.86989764584401,
       "unite": "°",
       "tol": 0.1,
       "affiche": "36,869…"
      }
     ],
     "correction": [
      "AB(5 − 1 ; 5 − 2) = (4 ; 3), ‖AB‖ = √(16 + 9) = 5.",
      "u · AB = 1 × 4 + 0 × 3 = 4 = ‖u‖ × ‖AB‖ × cos θ = 5 cos θ.",
      "cos θ = 0,8, θ = 36,869…°."
     ],
     "indice": "Calculatrice en degrés pour arccos, ou convertis ensuite.",
     "seance": 1
    },
    {
     "id": "m6-e2",
     "titre": "Distance entre deux balises",
     "enonce": "Deux balises sont vues à 3 m et 4 m, avec 60° entre les deux directions. Calculer BC², puis la distance BC entre les balises.",
     "champs": [
      {
       "type": "nombre",
       "label": "BC²",
       "valeur": 13,
       "tol": 1e-06,
       "affiche": "13"
      },
      {
       "type": "nombre",
       "label": "BC",
       "valeur": 3.6055512754639887,
       "unite": "m",
       "tol": 0.006,
       "affiche": "3,605…"
      }
     ],
     "correction": [
      "Al-Kashi : BC² = AB² + AC² − 2 × AB × AC × cos Â.",
      "BC² = 9 + 16 − 2 × 3 × 4 × 0,5 = 13.",
      "BC = √13 = 3,605… m."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m6-e3",
     "titre": "Orthogonalité",
     "enonce": "Calculer u · v pour u(2 ; −1) et v(1 ; 2). Les vecteurs sont-ils orthogonaux ?",
     "champs": [
      {
       "type": "nombre",
       "label": "u · v",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      },
      {
       "type": "choix",
       "label": "orthogonaux ?",
       "options": [
        "oui",
        "non"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "u · v = xx' + yy' = 2 × 1 + (−1) × 2 = 0.",
      "Produit scalaire nul : orthogonaux."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m6-e4",
     "titre": "Avec les normes et l'angle",
     "enonce": "Deux vecteurs de normes 3 et 4 forment un angle de 60°. Calculer leur produit scalaire.",
     "champs": [
      {
       "type": "nombre",
       "label": "produit scalaire",
       "valeur": 6,
       "tol": 1e-06,
       "affiche": "6"
      }
     ],
     "correction": [
      "u · v = ‖u‖ × ‖v‖ × cos θ = 3 × 4 × 1/2 = 6."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m6-e5",
     "titre": "Avec les coordonnées",
     "enonce": "Calculer u · v pour u(3 ; −2) et v(4 ; 5).",
     "champs": [
      {
       "type": "nombre",
       "label": "u · v",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "3 × 4 + (−2) × 5 = 12 − 10 = 2."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m6-e6",
     "titre": "Colinéarité",
     "enonce": "Pour quelle valeur de k les vecteurs u(2 ; 3) et v(6 ; k) sont-ils colinéaires ?",
     "champs": [
      {
       "type": "nombre",
       "label": "k",
       "valeur": 9,
       "tol": 1e-09,
       "affiche": "9"
      }
     ],
     "correction": [
      "Colinéaires ⇔ xy' − yx' = 0 : 2k − 3 × 6 = 0.",
      "k = 9 (et v = 3u)."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m6-e7",
     "titre": "Al-Kashi pour un angle",
     "enonce": "Un triangle a pour côtés AB = 5, AC = 7 et BC = 8. Calculer cos Â puis Â en degrés.",
     "champs": [
      {
       "type": "nombre",
       "label": "cos Â",
       "valeur": 0.14285714285714285,
       "tol": 0.002,
       "affiche": "0,142…"
      },
      {
       "type": "nombre",
       "label": "Â",
       "valeur": 81.78678929826181,
       "unite": "°",
       "tol": 0.1,
       "affiche": "81,786…"
      }
     ],
     "correction": [
      "64 = 25 + 49 − 2 × 5 × 7 × cos Â, donc 70 cos Â = 10.",
      "cos Â = 1/7 = 0,142…, Â = 81,786…°."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m6-e8",
     "titre": "Produit scalaire dans un repère",
     "enonce": "A(0 ; 0), B(3 ; 1), C(1 ; 4). Calculer AB · AC.",
     "champs": [
      {
       "type": "nombre",
       "label": "AB · AC",
       "valeur": 7,
       "tol": 1e-09,
       "affiche": "7"
      }
     ],
     "correction": [
      "AB(3 ; 1), AC(1 ; 4).",
      "AB · AC = 3 × 1 + 1 × 4 = 7."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m6-e9",
     "titre": "Norme d'une somme",
     "enonce": "‖u‖ = 3, ‖v‖ = 4 et u · v = 6. Calculer ‖u + v‖².",
     "champs": [
      {
       "type": "nombre",
       "label": "‖u + v‖²",
       "valeur": 37,
       "tol": 1e-09,
       "affiche": "37"
      }
     ],
     "correction": [
      "‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖².",
      "9 + 12 + 16 = 37."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m6-e10",
     "titre": "Trouver m",
     "enonce": "Pour quelle valeur de m les vecteurs (m ; 2) et (3 ; −6) sont-ils orthogonaux ?",
     "champs": [
      {
       "type": "nombre",
       "label": "m",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      }
     ],
     "correction": [
      "3m + 2 × (−6) = 0, donc 3m = 12 et m = 4."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "AB(x_{B} − x_{A} ; y_{B} − y_{A}) ; ‖u‖ = √(x² + y²).",
    "u · v = xx' + yy' = ‖u‖ ‖v‖ cos θ.",
    "u ⊥ v ⇔ u · v = 0. Colinéaires ⇔ xy' − yx' = 0.",
    "‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖².",
    "Al-Kashi : a² = b² + c² − 2bc cos Â."
   ],
   "code": [
    "produit_scalaire, norme et angle (avec math.acos)",
    "Le robot calcule l'angle vers sa cible et se tourne d'autant",
    "Test d'Al-Kashi contre la distance calculée directement"
   ],
   "reussite": "Calculer un produit scalaire de plusieurs façons, s'en servir pour un angle ou une orthogonalité.",
   "fichier": "module6.py",
   "squelette": "\"\"\"Module 6 : direction vers une cible.\n\nVérifie avec :  python -m robot_maths verifier 6\n\"\"\"\nimport math\n\n\ndef vecteur(A, B):\n    \"\"\"Coordonnées du vecteur AB.\"\"\"\n    raise NotImplementedError\n\n\ndef produit_scalaire(u, v):\n    \"\"\"u · v avec les coordonnées.\"\"\"\n    raise NotImplementedError\n\n\ndef norme(u):\n    \"\"\"‖u‖.\"\"\"\n    raise NotImplementedError\n\n\ndef angle(u, v):\n    \"\"\"Angle entre u et v, en degrés (math.acos puis math.degrees).\"\"\"\n    raise NotImplementedError\n\n\ndef al_kashi(b, c, angle_degres):\n    \"\"\"Longueur du troisième côté quand on connaît deux côtés b, c et l'angle entre eux.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Le robot en A(1 ; 2), cap (1 ; 0), cible B(5 ; 5) : de combien doit-il tourner ?\n    # Vérifier al_kashi sur un triangle donné par ses coordonnées, contre la distance directe.\n    pass\n"
  },
  {
   "n": 7,
   "titre": "Géométrie repérée, zone de détection",
   "robot": "Zone de détection, mur",
   "chapitres": "Vecteur normal, équation cartésienne, projection orthogonale, cercle, parabole",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m7-e1",
     "titre": "Le point est-il dans la zone ?",
     "enonce": "Le robot est en R(2 ; 1), avec une portée de 3 m. Sa zone a pour équation (x − 2)² + (y − 1)² = 9. Pour P(4 ; 3), calculer (x − 2)² + (y − 1)² et conclure.",
     "champs": [
      {
       "type": "nombre",
       "label": "(x − 2)² + (y − 1)²",
       "valeur": 8,
       "tol": 1e-09,
       "affiche": "8"
      },
      {
       "type": "choix",
       "label": "P est",
       "options": [
        "dans la zone",
        "sur le bord",
        "hors de la zone"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "(4 − 2)² + (3 − 1)² = 4 + 4 = 8.",
      "8 \u003c 9 = 3² : P est dans le disque."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m7-e2",
     "titre": "Le mur",
     "enonce": "Le mur a pour équation 3x + 4y − 20 = 0. Calculer 3x + 4y pour le point (4 ; 2), puis donner un vecteur normal n(a ; b).",
     "champs": [
      {
       "type": "nombre",
       "label": "3 × 4 + 4 × 2",
       "valeur": 20,
       "tol": 1e-09,
       "affiche": "20"
      },
      {
       "type": "nombre",
       "label": "a",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "b",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      }
     ],
     "correction": [
      "3 × 4 + 4 × 2 = 20 : le point est sur le mur.",
      "Pour ax + by + c = 0, le vecteur n(a ; b) est normal : n(3 ; 4)."
     ],
     "indice": "Donne le vecteur normal lu directement dans l'équation.",
     "seance": 1
    },
    {
     "id": "m7-e3",
     "titre": "Projeté du robot sur le mur",
     "enonce": "On cherche H = R + t·n, avec R(2 ; 1) et n(3 ; 4), sur le mur 3x + 4y − 20 = 0. Calculer t, les coordonnées de H, puis RH. Le mur est-il détecté (portée 3 m) ?",
     "champs": [
      {
       "type": "nombre",
       "label": "t",
       "valeur": 0.4,
       "tol": 1e-06,
       "affiche": "0,4"
      },
      {
       "type": "nombre",
       "label": "x de H",
       "valeur": 3.2,
       "tol": 1e-06,
       "affiche": "3,2"
      },
      {
       "type": "nombre",
       "label": "y de H",
       "valeur": 2.6,
       "tol": 1e-06,
       "affiche": "2,6"
      },
      {
       "type": "nombre",
       "label": "RH",
       "valeur": 2,
       "tol": 1e-06,
       "unite": "m",
       "affiche": "2"
      },
      {
       "type": "choix",
       "label": "détecté ?",
       "options": [
        "oui",
        "non"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "H(2 + 3t ; 1 + 4t) sur le mur : 3(2 + 3t) + 4(1 + 4t) = 20, donc 10 + 25t = 20 et t = 0,4.",
      "H(3,2 ; 2,6).",
      "RH = t × ‖n‖ = 0,4 × 5 = 2 m \u003c 3 m : détecté."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m7-e4",
     "titre": "Droite par un vecteur normal",
     "enonce": "La droite passe par A(1 ; 2) et a pour vecteur normal (2 ; −1). Son équation est 2x − y + c = 0 : trouver c.",
     "champs": [
      {
       "type": "nombre",
       "label": "c",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      }
     ],
     "correction": [
      "2 × 1 − 2 + c = 0, donc c = 0.",
      "Équation : 2x − y = 0."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m7-e5",
     "titre": "Sommet de la parabole",
     "enonce": "Donner le sommet de la parabole y = −5x² + 6x + 1.",
     "champs": [
      {
       "type": "nombre",
       "label": "x du sommet",
       "valeur": 0.6,
       "tol": 1e-06,
       "affiche": "0,6"
      },
      {
       "type": "nombre",
       "label": "y du sommet",
       "valeur": 2.8,
       "tol": 1e-06,
       "affiche": "2,8"
      }
     ],
     "correction": [
      "x = −b/(2a) = 0,6, y = −5 × 0,36 + 3,6 + 1 = 2,8.",
      "C'est la trajectoire de la balle du module 2."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m7-e6",
     "titre": "Centre et rayon",
     "enonce": "Trouver le centre et le rayon du cercle x² + y² − 4x + 6y − 3 = 0.",
     "champs": [
      {
       "type": "nombre",
       "label": "x du centre",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "y du centre",
       "valeur": -3,
       "tol": 1e-09,
       "affiche": "−3"
      },
      {
       "type": "nombre",
       "label": "rayon",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      }
     ],
     "correction": [
      "x² − 4x = (x − 2)² − 4 et y² + 6y = (y + 3)² − 9.",
      "(x − 2)² + (y + 3)² = 3 + 4 + 9 = 16 : centre (2 ; −3), rayon 4."
     ],
     "indice": "Forme canonique en x, puis en y.",
     "seance": 2
    },
    {
     "id": "m7-e7",
     "titre": "Droite par un vecteur directeur",
     "enonce": "La droite passe par (1 ; 1) et a pour vecteur directeur (2 ; 5). Son équation s'écrit 5x − 2y + c = 0 : trouver c.",
     "champs": [
      {
       "type": "nombre",
       "label": "c",
       "valeur": -3,
       "tol": 1e-09,
       "affiche": "−3"
      }
     ],
     "correction": [
      "Un vecteur normal est (5 ; −2), orthogonal à (2 ; 5).",
      "5 − 2 + c = 0, donc c = −3."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m7-e8",
     "titre": "Distance à l'origine",
     "enonce": "Calculer la distance du point O(0 ; 0) au mur 3x + 4y − 20 = 0.",
     "champs": [
      {
       "type": "nombre",
       "label": "distance",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      }
     ],
     "correction": [
      "d = |ax + by + c| / √(a² + b²) = |−20| / 5 = 4."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m7-e9",
     "titre": "Sur le bord",
     "enonce": "Le point Q(5 ; 1) est-il dans la zone (x − 2)² + (y − 1)² ≤ 9 ?",
     "champs": [
      {
       "type": "choix",
       "label": "Q est",
       "options": [
        "dans la zone",
        "sur le bord",
        "hors de la zone"
       ],
       "bon": 1
      }
     ],
     "correction": [
      "(5 − 2)² + 0² = 9 = 3² : Q est exactement sur le cercle."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m7-e10",
     "titre": "Pied du mur",
     "enonce": "Où le mur 3x + 4y − 20 = 0 coupe-t-il l'axe des abscisses ?",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 6.666666666666667,
       "tol": 0.005,
       "affiche": "6,666…"
      }
     ],
     "correction": [
      "y = 0 : 3x = 20, x = 20/3 = 6,666…"
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Droite ax + by + c = 0 : vecteur normal n(a ; b), vecteur directeur (−b ; a).",
    "Cercle de centre (x₀ ; y₀) et de rayon r : (x − x₀)² + (y − y₀)² = r².",
    "Point dans le disque : (x − x₀)² + (y − y₀)² \u003c r².",
    "Distance d'un point à une droite : |ax + by + c| / √(a² + b²).",
    "Projeté H de R : H = R + t·n, t trouvé en écrivant que H est sur la droite.",
    "Parabole y = ax² + bx + c : sommet d'abscisse −b/(2a)."
   ],
   "code": [
    "dans_zone(P, centre, rayon)",
    "distance_point_droite(P, a, b, c), qui renvoie 2 pour R et le mur",
    "Le robot avance et affiche l'instant où il détecte le mur"
   ],
   "reussite": "Écrire l'équation d'un cercle et d'une droite par un vecteur normal, savoir si un point est dans une zone.",
   "fichier": "module7.py",
   "squelette": "\"\"\"Module 7 : zone de détection et mur.\n\nVérifie avec :  python -m robot_maths verifier 7\n\"\"\"\nimport math\n\n\ndef dans_zone(P, centre, rayon):\n    \"\"\"True si P est dans le disque (bord compris), False sinon.\"\"\"\n    raise NotImplementedError\n\n\ndef distance_point_droite(P, a, b, c):\n    \"\"\"Distance de P à la droite ax + by + c = 0 : |ax + by + c| / √(a² + b²).\"\"\"\n    raise NotImplementedError\n\n\ndef projete(P, a, b, c):\n    \"\"\"Projeté orthogonal H de P sur la droite ax + by + c = 0 (H = P + t·n).\"\"\"\n    raise NotImplementedError\n\n\ndef instant_detection(depart, direction, rayon, mur, pas):\n    \"\"\"Le robot part de depart et avance de direction × t (t = 0, pas, 2*pas, ...).\n\n    mur = (a, b, c). Renvoie le premier t où la distance au mur est \u003c= rayon.\n    \"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Afficher : « mur détecté à t = ... s ».\n    pass\n"
  },
  {
   "n": 8,
   "titre": "Probabilités conditionnelles, fiabilité",
   "robot": "Fiabilité des capteurs",
   "chapitres": "Probabilité conditionnelle, arbres, probabilités totales, indépendance, répétition",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m8-e1",
     "titre": "L'arbre pondéré",
     "enonce": "Obstacle O avec P(O) = 0,1. Le capteur détecte (D) avec P_{O}(D) = 0,95, et donne une fausse alarme avec P_{Ō}(D) = 0,08. Calculer P(O ∩ D) et P(Ō ∩ D).",
     "champs": [
      {
       "type": "nombre",
       "label": "P(O ∩ D)",
       "valeur": 0.095,
       "tol": 0.0001,
       "affiche": "0,095"
      },
      {
       "type": "nombre",
       "label": "P(Ō ∩ D)",
       "valeur": 0.07200000000000001,
       "tol": 0.0001,
       "affiche": "0,072"
      }
     ],
     "correction": [
      "Premier niveau : O (0,1) et Ō (0,9).",
      "Second niveau : D sachant O (0,95), D sachant Ō (0,08).",
      "P(O ∩ D) = 0,1 × 0,95 = 0,095 ; P(Ō ∩ D) = 0,9 × 0,08 = 0,072."
     ],
     "indice": "On multiplie le long d'une branche.",
     "seance": 1
    },
    {
     "id": "m8-e2",
     "titre": "Probabilités totales",
     "enonce": "Avec le même arbre, calculer P(D).",
     "champs": [
      {
       "type": "nombre",
       "label": "P(D)",
       "valeur": 0.167,
       "tol": 0.0001,
       "affiche": "0,167"
      }
     ],
     "correction": [
      "O et Ō forment une partition : P(D) = P(O ∩ D) + P(Ō ∩ D).",
      "0,095 + 0,072 = 0,167."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m8-e3",
     "titre": "Vrai obstacle quand ça sonne ?",
     "enonce": "Le capteur déclenche. Quelle est la probabilité qu'il y ait vraiment un obstacle ?",
     "champs": [
      {
       "type": "nombre",
       "label": "P_{D}(O)",
       "valeur": 0.5688622754491017,
       "tol": 0.005,
       "affiche": "0,568…"
      },
      {
       "type": "choix",
       "label": "commentaire",
       "options": [
        "le capteur est fiable à 95 %, donc l'alarme aussi",
        "les obstacles sont rares : beaucoup d'alarmes sont fausses",
        "le calcul est faux, c'est 0,95"
       ],
       "bon": 1
      }
     ],
     "correction": [
      "P_{D}(O) = P(O ∩ D) / P(D) = 0,095 / 0,167 = 0,568…",
      "Environ une alarme sur deux est fausse : il y a 9 fois plus de situations sans obstacle."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m8-e4",
     "titre": "Au moins une fausse alarme",
     "enonce": "Sans obstacle, on fait 4 mesures indépendantes. Probabilité d'au moins une fausse alarme ?",
     "champs": [
      {
       "type": "nombre",
       "label": "probabilité",
       "valeur": 0.2836070399999999,
       "tol": 0.004,
       "affiche": "0,283…"
      }
     ],
     "correction": [
      "Contraire : aucune fausse alarme, probabilité 0,92⁴.",
      "1 − 0,92⁴ = 0,283…"
     ],
     "indice": "« Au moins une » : passe par l'événement contraire.",
     "seance": 1
    },
    {
     "id": "m8-e5",
     "titre": "Deux capteurs",
     "enonce": "Deux capteurs indépendants, sans obstacle : probabilité qu'ils donnent tous les deux une fausse alarme ?",
     "champs": [
      {
       "type": "nombre",
       "label": "probabilité",
       "valeur": 0.0064,
       "tol": 1e-05,
       "affiche": "0,006…"
      }
     ],
     "correction": [
      "Indépendance : P(A ∩ B) = P(A) × P(B) = 0,08 × 0,08 = 0,0064."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m8-e6",
     "titre": "Le capteur se tait",
     "enonce": "Calculer P(D̄), puis la probabilité d'un obstacle quand le capteur ne déclenche pas.",
     "champs": [
      {
       "type": "nombre",
       "label": "P(D̄)",
       "valeur": 0.833,
       "tol": 0.0001,
       "affiche": "0,833"
      },
      {
       "type": "nombre",
       "label": "P_{D̄}(O)",
       "valeur": 0.006002400960384159,
       "tol": 0.0003,
       "affiche": "0,006…"
      }
     ],
     "correction": [
      "P(D̄) = 1 − 0,167 = 0,833.",
      "P_{D̄}(O) = 0,1 × 0,05 / 0,833 = 0,0060… : le silence est rassurant."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m8-e7",
     "titre": "Indépendance",
     "enonce": "P(A) = 0,3, P(B) = 0,5 et P(A ∩ B) = 0,15. A et B sont-ils indépendants ?",
     "champs": [
      {
       "type": "choix",
       "label": "indépendants ?",
       "options": [
        "oui",
        "non"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "P(A) × P(B) = 0,15 = P(A ∩ B) : indépendants."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m8-e8",
     "titre": "Probabilité conditionnelle",
     "enonce": "P(A ∩ B) = 0,12 et P(B) = 0,4. Calculer P_{B}(A).",
     "champs": [
      {
       "type": "nombre",
       "label": "P_{B}(A)",
       "valeur": 0.3,
       "tol": 1e-06,
       "affiche": "0,3"
      }
     ],
     "correction": [
      "P_{B}(A) = 0,12 / 0,4 = 0,3."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m8-e9",
     "titre": "Trois mesures",
     "enonce": "Chaque mesure est juste avec la probabilité 0,95, indépendamment. Probabilité que exactement 2 mesures sur 3 soient justes ?",
     "champs": [
      {
       "type": "nombre",
       "label": "probabilité",
       "valeur": 0.135375,
       "tol": 0.001,
       "affiche": "0,135…"
      }
     ],
     "correction": [
      "Trois chemins de l'arbre : JJF, JFJ, FJJ.",
      "3 × 0,95² × 0,05 = 0,1353…"
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "P_{A}(B) = P(A ∩ B) / P(A).",
    "Arbre : on multiplie le long d'une branche, on additionne les branches qui mènent au même événement.",
    "Probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B).",
    "« À l'envers » : P_{B}(A) = P(A ∩ B) / P(B).",
    "A et B indépendants ⇔ P(A ∩ B) = P(A) × P(B).",
    "« Au moins un » : 1 − P(aucun)."
   ],
   "code": [
    "Simulation de 100 000 situations avec random",
    "Fréquence de « vrai obstacle quand le capteur déclenche », comparée à 0,57",
    "Simulation de 4 mesures successives"
   ],
   "reussite": "Construire un arbre, appliquer les probabilités totales, calculer une probabilité conditionnelle à l'envers.",
   "fichier": "module8.py",
   "squelette": "\"\"\"Module 8 : fiabilité des capteurs.\n\nVérifie avec :  python -m robot_maths verifier 8\n\"\"\"\nimport random\n\n\ndef proba_au_moins_une(p, k):\n    \"\"\"Probabilité d'au moins un succès en k épreuves indépendantes de probabilité p.\"\"\"\n    raise NotImplementedError\n\n\ndef frequence_vrai_obstacle(n):\n    \"\"\"Simule n situations : obstacle avec probabilité 0,1 ; détection 0,95 s'il y en a un,\n    fausse alarme 0,08 sinon. Renvoie la fréquence des obstacles parmi les situations\n    où le capteur a déclenché.\n    \"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Comparer frequence_vrai_obstacle(100000) au calcul à la main.\n    # Simuler 4 mesures successives sans obstacle, beaucoup de fois, et compter\n    # la fréquence d'« au moins une fausse alarme ».\n    pass\n"
  },
  {
   "n": 9,
   "titre": "Variables aléatoires, durée de trajet",
   "robot": "Durée de trajet aléatoire",
   "chapitres": "Loi, espérance, variance, écart type, linéarité, König-Huygens, simulation",
   "duree": "1 semaine",
   "exercices": [
    {
     "id": "m9-e1",
     "titre": "Une loi valide",
     "enonce": "Le détour X vaut 0 s (probabilité 0,6), 2 s (0,3) ou 5 s (0,1). Calculer la somme des probabilités.",
     "champs": [
      {
       "type": "nombre",
       "label": "somme",
       "valeur": 1,
       "tol": 1e-06,
       "affiche": "1"
      }
     ],
     "correction": [
      "0,6 + 0,3 + 0,1 = 1 : c'est bien une loi de probabilité."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m9-e2",
     "titre": "Espérance",
     "enonce": "Calculer E(X) pour la même loi.",
     "champs": [
      {
       "type": "nombre",
       "label": "E(X)",
       "valeur": 1.1,
       "tol": 1e-06,
       "unite": "s",
       "affiche": "1,1"
      }
     ],
     "correction": [
      "E(X) = Σ xᵢ pᵢ = 0 × 0,6 + 2 × 0,3 + 5 × 0,1 = 1,1 s.",
      "En moyenne, sur beaucoup de trajets, le détour dure 1,1 s."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m9-e3",
     "titre": "Variance et écart type",
     "enonce": "Calculer E(X²), V(X) avec la formule de König-Huygens, puis σ(X).",
     "champs": [
      {
       "type": "nombre",
       "label": "E(X²)",
       "valeur": 3.7,
       "tol": 1e-06,
       "affiche": "3,7"
      },
      {
       "type": "nombre",
       "label": "V(X)",
       "valeur": 2.49,
       "tol": 0.0001,
       "affiche": "2,49"
      },
      {
       "type": "nombre",
       "label": "σ(X)",
       "valeur": 1.57797338380595,
       "unite": "s",
       "tol": 0.006,
       "affiche": "1,577…"
      }
     ],
     "correction": [
      "E(X²) = 0² × 0,6 + 2² × 0,3 + 5² × 0,1 = 1,2 + 2,5 = 3,7.",
      "V(X) = E(X²) − E(X)² = 3,7 − 1,21 = 2,49.",
      "σ(X) = √2,49 = 1,577… s."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m9-e4",
     "titre": "Durée du trajet",
     "enonce": "Le trajet dure Y = 10 + 3X. Calculer E(Y) et V(Y).",
     "champs": [
      {
       "type": "nombre",
       "label": "E(Y)",
       "valeur": 13.3,
       "tol": 1e-06,
       "unite": "s",
       "affiche": "13,3"
      },
      {
       "type": "nombre",
       "label": "V(Y)",
       "valeur": 22.410000000000004,
       "tol": 0.0001,
       "affiche": "22,41"
      }
     ],
     "correction": [
      "E(aX + b) = aE(X) + b : E(Y) = 10 + 3 × 1,1 = 13,3 s.",
      "V(aX + b) = a² V(X) : V(Y) = 9 × 2,49 = 22,41."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m9-e5",
     "titre": "Jeu de dé",
     "enonce": "On lance un dé équilibré : on gagne 6 points sur un 6 et on perd 1 point sinon. Calculer E(X).",
     "champs": [
      {
       "type": "nombre",
       "label": "E(X)",
       "valeur": 0.16666666666666666,
       "tol": 0.002,
       "affiche": "0,166…"
      }
     ],
     "correction": [
      "E(X) = 6 × 1/6 + (−1) × 5/6 = 1/6.",
      "1/6 = 0,166… : le jeu est favorable."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m9-e6",
     "titre": "Probabilité manquante",
     "enonce": "X prend les valeurs 1, 2 et 3 avec les probabilités 0,2, p et 0,5. Trouver p puis E(X).",
     "champs": [
      {
       "type": "nombre",
       "label": "p",
       "valeur": 0.3,
       "tol": 1e-06,
       "affiche": "0,3"
      },
      {
       "type": "nombre",
       "label": "E(X)",
       "valeur": 2.3,
       "tol": 1e-06,
       "affiche": "2,3"
      }
     ],
     "correction": [
      "0,2 + p + 0,5 = 1, donc p = 0,3.",
      "E(X) = 0,2 + 0,6 + 1,5 = 2,3."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m9-e7",
     "titre": "Linéarité",
     "enonce": "E(X) = 4 et V(X) = 1,5. Calculer E(2X − 3) et V(2X − 3).",
     "champs": [
      {
       "type": "nombre",
       "label": "E(2X − 3)",
       "valeur": 5,
       "tol": 1e-09,
       "affiche": "5"
      },
      {
       "type": "nombre",
       "label": "V(2X − 3)",
       "valeur": 6,
       "tol": 1e-06,
       "affiche": "6"
      }
     ],
     "correction": [
      "E(2X − 3) = 2 × 4 − 3 = 5.",
      "V(2X − 3) = 2² × 1,5 = 6 : la constante ne change pas la dispersion."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m9-e8",
     "titre": "Jeu équitable",
     "enonce": "X vaut a avec la probabilité 0,25 et −2 avec la probabilité 0,75. Pour quel a le jeu est-il équitable (E(X) = 0) ?",
     "champs": [
      {
       "type": "nombre",
       "label": "a",
       "valeur": 6,
       "tol": 1e-06,
       "affiche": "6"
      }
     ],
     "correction": [
      "0,25a − 1,5 = 0, donc a = 6."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "m9-e9",
     "titre": "Probabilité d'un événement",
     "enonce": "Avec la loi du détour (0 : 0,6 ; 2 : 0,3 ; 5 : 0,1), calculer P(X ≥ 2).",
     "champs": [
      {
       "type": "nombre",
       "label": "P(X ≥ 2)",
       "valeur": 0.4,
       "tol": 1e-06,
       "affiche": "0,4"
      }
     ],
     "correction": [
      "P(X = 2) + P(X = 5) = 0,3 + 0,1 = 0,4."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Loi : les pᵢ sont positives et leur somme vaut 1.",
    "E(X) = Σ xᵢ pᵢ.",
    "V(X) = E(X²) − E(X)² (König-Huygens) ; σ(X) = √V(X).",
    "E(aX + b) = aE(X) + b ; V(aX + b) = a² V(X).",
    "Sur beaucoup de simulations, la moyenne observée se rapproche de E(X)."
   ],
   "code": [
    "Simulation de 10 000 trajets avec random.choices",
    "Moyenne et écart type observés, comparés à 1,1 et 1,577…",
    "Effet de la taille de l'échantillon : 100, 1 000 puis 10 000 trajets"
   ],
   "reussite": "Calculer espérance, variance et écart type à partir d'un tableau de loi.",
   "fichier": "module9.py",
   "squelette": "\"\"\"Module 9 : durée de trajet aléatoire.\n\nVérifie avec :  python -m robot_maths verifier 9\n\"\"\"\nimport random\n\n\ndef esperance(valeurs, probas):\n    raise NotImplementedError\n\n\ndef variance(valeurs, probas):\n    \"\"\"Avec la formule de König-Huygens.\"\"\"\n    raise NotImplementedError\n\n\ndef ecart_type(valeurs, probas):\n    raise NotImplementedError\n\n\ndef simuler_trajets(n):\n    \"\"\"Liste de n durées de détour tirées avec random.choices([0, 2, 5], [0.6, 0.3, 0.1]).\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Moyenne et écart type observés pour 100, 1 000 puis 10 000 trajets.\n    pass\n"
  },
  {
   "n": 10,
   "titre": "Synthèse, robot complet",
   "robot": "Robot complet, sujets chronométrés",
   "chapitres": "Tous les chapitres, sujets d'entraînement",
   "duree": "2 semaines",
   "exercices": [
    {
     "id": "m10-e1",
     "titre": "Capteur (module 0)",
     "enonce": "Le capteur renvoie n = 307. Avec V = 5n/1023 et d = 40V − 20, calculer d.",
     "champs": [
      {
       "type": "nombre",
       "label": "d",
       "valeur": 40.019550342130984,
       "tol": 0.05,
       "unite": "cm",
       "affiche": "40,019…"
      }
     ],
     "correction": [
      "V = 1535/1023 = 1,500… V.",
      "d = 40V − 20 = 40,019… cm."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e2",
     "titre": "Batterie (module 1)",
     "enonce": "Modèle B : vₙ = 100 × 0,98ⁿ. Charge restante au cycle 30 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "v_{30}",
       "valeur": 54.54843193824369,
       "tol": 0.02,
       "unite": "%",
       "affiche": "54,548…"
      }
     ],
     "correction": [
      "100 × 0,98^{30} = 54,548… %."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e3",
     "titre": "Freinage (module 2)",
     "enonce": "d(v) = 0,1v + 0,5v². L'obstacle est à 4,8 m : quelle vitesse maximale ?",
     "champs": [
      {
       "type": "nombre",
       "label": "v max",
       "valeur": 3,
       "tol": 1e-06,
       "unite": "m/s",
       "affiche": "3"
      }
     ],
     "correction": [
      "0,5v² + 0,1v − 4,8 ≤ 0 : Δ = 0,01 + 9,6 = 9,61 = 3,1².",
      "Racine positive : (−0,1 + 3,1)/1 = 3 m/s."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e4",
     "titre": "Exp et dérivée (modules 3 et 4)",
     "enonce": "f(t) = t² e^{−t} pour t ≥ 0. Calculer f'(t), puis la valeur maximale de f.",
     "champs": [
      {
       "type": "nombre",
       "label": "t du maximum",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "maximum",
       "valeur": 0.5413411329464508,
       "tol": 0.002,
       "affiche": "0,541…"
      }
     ],
     "correction": [
      "f'(t) = 2t e^{−t} − t² e^{−t} = t(2 − t)e^{−t}.",
      "f' > 0 sur ]0 ; 2[, f' \u003c 0 après 2.",
      "f(2) = 4e^{−2} = 0,541…"
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e5",
     "titre": "Cap vers la cible (modules 5 et 6)",
     "enonce": "Le robot en O(0 ; 0), cap u(1 ; 0), vise B(6 ; 8). Distance OB et angle de rotation en degrés ?",
     "champs": [
      {
       "type": "nombre",
       "label": "OB",
       "valeur": 10,
       "tol": 1e-09,
       "affiche": "10"
      },
      {
       "type": "nombre",
       "label": "angle",
       "valeur": 53.13010235415599,
       "unite": "°",
       "tol": 0.1,
       "affiche": "53,130…"
      }
     ],
     "correction": [
      "OB = √(36 + 64) = 10.",
      "cos θ = 6/10 = 0,6, θ = 53,130…°."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e6",
     "titre": "Mur (module 7)",
     "enonce": "Robot en (1 ; 1), portée 2 m, mur x + y − 5 = 0. Distance au mur, et détection ?",
     "champs": [
      {
       "type": "nombre",
       "label": "distance",
       "valeur": 2.1213203435596424,
       "tol": 0.005,
       "unite": "m",
       "affiche": "2,121…"
      },
      {
       "type": "choix",
       "label": "détecté ?",
       "options": [
        "oui",
        "non"
       ],
       "bon": 1
      }
     ],
     "correction": [
      "d = |1 + 1 − 5| / √2 = 3/√2 = 2,121… m.",
      "Plus de 2 m : pas encore détecté."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e7",
     "titre": "Deux capteurs (module 8)",
     "enonce": "Deux capteurs indépendants détectent chacun un vrai obstacle avec la probabilité 0,95. Probabilité qu'au moins un des deux le détecte ?",
     "champs": [
      {
       "type": "nombre",
       "label": "probabilité",
       "valeur": 0.9975,
       "tol": 0.0001,
       "affiche": "0,997…"
      }
     ],
     "correction": [
      "1 − 0,05² = 1 − 0,0025 = 0,9975."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "m10-e8",
     "titre": "Durée moyenne (module 9)",
     "enonce": "Chaque trajet a un détour d'espérance 1,1 s et dure 10 + 3X. Durée moyenne de 20 trajets ?",
     "champs": [
      {
       "type": "nombre",
       "label": "durée totale",
       "valeur": 266.0,
       "tol": 1e-06,
       "unite": "s",
       "affiche": "266"
      }
     ],
     "correction": [
      "E(Y) = 13,3 s par trajet, et l'espérance d'une somme est la somme des espérances.",
      "20 × 13,3 = 266 s."
     ],
     "indice": "",
     "seance": 1
    }
   ],
   "fiche": [
    "Relire les fiches des modules 0 à 9 et le cahier d'erreurs.",
    "Sujet chronométré : lire tout le sujet, commencer par ce qu'on sait faire.",
    "Sujets de l'épreuve anticipée : à récupérer sur Éduscol, format à vérifier."
   ],
   "code": [
    "Un programme qui anime le robot sur une carte 2D avec toutes les fonctions",
    "Une page de bilan : chaque fonction reliée à son chapitre",
    "Trois sujets chronométrés corrigés, avec cahier d'erreurs"
   ],
   "reussite": "Livrer le robot complet et corriger trois sujets chronométrés.",
   "fichier": "robot.py",
   "squelette": "\"\"\"Module 10 : le robot complet.\n\nCopie ici tes fichiers module0.py à module9.py (même dossier), puis :\n    python -m robot_maths verifier 10 robot.py\n\"\"\"\nfrom module0 import *  # noqa: F401,F403\nfrom module1 import *  # noqa: F401,F403\nfrom module2 import *  # noqa: F401,F403\nfrom module3 import *  # noqa: F401,F403\nfrom module4 import *  # noqa: F401,F403\nfrom module5 import *  # noqa: F401,F403\nfrom module6 import *  # noqa: F401,F403\nfrom module7 import *  # noqa: F401,F403\nfrom module8 import *  # noqa: F401,F403\nfrom module9 import *  # noqa: F401,F403\n\n\ndef simulation():\n    \"\"\"Anime le robot sur une carte 2D (turtle ou pygame) :\n    - il lit son capteur (module 0) et gère sa batterie (module 1) ;\n    - il règle sa vitesse maximale (modules 2 et 3) ;\n    - il se tourne vers une cible et avance (modules 5 et 6) ;\n    - il détecte les murs (module 7) avec un capteur imparfait (modules 8 et 9).\n    \"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    simulation()\n"
  }
 ],
 "suivi": [
  [
   "phase1",
   "Phase 1 terminée : modules 0 à 2 et sujet chronométré"
  ],
  [
   "bacblanc",
   "Bac blanc passé, bilan des erreurs fait"
  ],
  [
   "m3",
   "Module 3 validé"
  ],
  [
   "mc1",
   "Mini-contrôle 1 (modules 0 à 3)"
  ],
  [
   "m4",
   "Module 4 validé"
  ],
  [
   "m5",
   "Module 5 validé"
  ],
  [
   "m6",
   "Module 6 validé"
  ],
  [
   "m7",
   "Module 7 validé"
  ],
  [
   "mc2",
   "Mini-contrôle 2 (modules 4 à 7)"
  ],
  [
   "m8",
   "Module 8 validé"
  ],
  [
   "m9",
   "Module 9 validé"
  ],
  [
   "mc3",
   "Mini-contrôle 3 (modules 8 et 9, puis révision des trois premiers modules)"
  ],
  [
   "m10",
   "Module 10 : robot complet livré"
  ],
  [
   "sujets",
   "Trois sujets chronométrés corrigés"
  ]
 ],
 "phase1": [
  [
   "1 à 2",
   "Module 0 : pourcentages, calcul littéral, fonctions affines",
   "Passer d'un pourcentage à un coefficient multiplicateur, retrouver une fonction affine par deux points"
  ],
  [
   "3 à 6",
   "Module 1 : suites arithmétiques et géométriques",
   "Écrire le terme général, résoudre un problème de seuil"
  ],
  [
   "7 à 11",
   "Module 2 : second degré",
   "Résoudre équations et inéquations, passer d'une forme à l'autre"
  ],
  [
   "12 à 13",
   "Un sujet complet chronométré, puis correction",
   "Repérer les erreurs récurrentes"
  ],
  [
   "14",
   "Relecture de la fiche de formules et du cahier d'erreurs, repos",
   "Arriver reposé"
  ]
 ],
 "regles": [
  "Le calcul à la main vient avant le code.",
  "Un exercice raté est refait trois jours plus tard.",
  "Chaque chapitre donne une page de formules et quelques lignes dans un cahier d'erreurs.",
  "Un module non validé après 2 jours de retard est mis de côté, on y revient en fin de semaine suivante."
 ],
 "verif": "\"\"\"Vérifie les fonctions du robot écrites par l'élève.\n\nLe vérificateur compare aux résultats du calcul à la main ; il ne contient aucune solution.\n\"\"\"\n\nimport importlib.util\nimport math\nimport sys\nfrom pathlib import Path\n\n\nclass Test:\n    def __init__(self, fonction, appel, attendu, tol=1e-6, comparer=None):\n        self.fonction, self.appel, self.attendu, self.tol = fonction, appel, attendu, tol\n        self.comparer = comparer\n\n\ndef _proche(a, b, tol):\n    if isinstance(b, bool) or isinstance(a, bool):\n        return a is b or a == b\n    if isinstance(b, (list, tuple)):\n        return isinstance(a, (list, tuple)) and len(a) == len(b) and all(_proche(x, y, tol) for x, y in zip(a, b))\n    try:\n        return abs(float(a) - float(b)) \u003c= tol\n    except (TypeError, ValueError):\n        return False\n\n\ndef _f(x):\n    return x ** 3 - 6 * x ** 2 + 9 * x\n\n\nTESTS = {\n    0: [Test(\"can_vers_volts\", \"(0)\", 0), Test(\"can_vers_volts\", \"(1023)\", 5),\n        Test(\"can_vers_volts\", \"(512)\", 5 * 512 / 1023),\n        Test(\"volts_vers_distance\", \"(1)\", 20), Test(\"volts_vers_distance\", \"(3)\", 100),\n        Test(\"volts_vers_distance\", \"(can_vers_volts(512))\", 40 * 5 * 512 / 1023 - 20),\n        Test(\"moyenne\", \"([12, 15, 9, 14])\", 12.5), Test(\"moyenne\", \"([2.5])\", 2.5),\n        Test(\"minimum\", \"([3, 1, 2, 8])\", 1), Test(\"maximum\", \"([3, 1, 2, 8])\", 8),\n        Test(\"minimum\", \"([-4, -9, -1])\", -9)],\n    1: [Test(\"modele_a\", \"(0)\", 100), Test(\"modele_a\", \"(66)\", 1), Test(\"modele_a\", \"(67)\", -0.5),\n        Test(\"modele_b\", \"(10)\", 100 * 0.98 ** 10),\n        Test(\"termes\", \"(modele_b, 3)\", [100, 98, 96.04], tol=1e-9),\n        Test(\"termes\", \"(modele_a, 100)\", 100, comparer=lambda r, a: len(r) == a),\n        Test(\"premier_rang_sous\", \"(20)\", 80), Test(\"premier_rang_sous\", \"(50)\", 35),\n        Test(\"distance_totale\", \"(20)\", 420), Test(\"distance_totale\", \"(1)\", 2),\n        Test(\"distance_totale\", \"(n) pour n de 0 à 50\", True,\n             comparer=lambda r, a: r is a)],\n    2: [Test(\"racines\", \"(1, -5, 6)\", [2, 3]), Test(\"racines\", \"(1, 2, 5)\", []),\n        Test(\"racines\", \"(1, -2, 1)\", [1]), Test(\"racines\", \"(2, -3, -2)\", [-0.5, 2]),\n        Test(\"racines\", \"(0.5, 0.1, -2)\", sorted([(-0.1 - math.sqrt(4.01)), (-0.1 + math.sqrt(4.01))])),\n        Test(\"hauteur\", \"(0.6)\", 2.8), Test(\"hauteur\", \"(0)\", 1),\n        Test(\"sommet\", \"(-5, 6, 1)\", [0.6, 2.8]),\n        Test(\"vitesse_max_balayage\", \"(2, 0.001)\", (-0.1 + math.sqrt(4.01)), tol=0.002)],\n    3: [Test(\"position\", \"(4)\", 4), Test(\"vitesse\", \"(2)\", -3), Test(\"vitesse\", \"(1)\", 0),\n        Test(\"taux\", \"(position, 2, 0.001)\", -3, tol=0.01),\n        Test(\"energie\", \"(2)\", 20), Test(\"energie\", \"(1)\", 25),\n        Test(\"minimum_balayage\", \"(energie, 0.5, 5, 0.01)\", [2, 20], tol=0.01)],\n    4: [Test(\"tension\", \"(0)\", 0), Test(\"tension\", \"(1)\", 5 * (1 - math.exp(-1))),\n        Test(\"tension\", \"(3)\", 5 * (1 - math.exp(-3))),\n        Test(\"premier_instant\", \"(4.5, 0.01)\", 2.31, tol=0.001)],\n    5: [Test(\"deg_vers_rad\", \"(180)\", math.pi), Test(\"deg_vers_rad\", \"(150)\", 5 * math.pi / 6),\n        Test(\"avancer\", \"((0, 0), math.pi / 4, 2)\", [math.sqrt(2), math.sqrt(2)]),\n        Test(\"avancer\", \"((1, 1), math.pi, 3)\", [-2, 1]),\n        Test(\"parcours_carre\", \"()\", [0, 0], tol=1e-9),\n        Test(\"signal\", \"(0)\", 2.5), Test(\"signal\", \"(0.005)\", 5), Test(\"signal\", \"(0.015)\", 0)],\n    6: [Test(\"vecteur\", \"((1, 2), (5, 5))\", [4, 3]),\n        Test(\"produit_scalaire\", \"((2, -1), (1, 2))\", 0), Test(\"produit_scalaire\", \"((3, -2), (4, 5))\", 2),\n        Test(\"norme\", \"((4, 3))\", 5), Test(\"angle\", \"((1, 0), (4, 3))\", math.degrees(math.acos(0.8))),\n        Test(\"angle\", \"((2, -1), (1, 2))\", 90), Test(\"al_kashi\", \"(3, 4, 60)\", math.sqrt(13))],\n    7: [Test(\"dans_zone\", \"((4, 3), (2, 1), 3)\", True), Test(\"dans_zone\", \"((6, 1), (2, 1), 3)\", False),\n        Test(\"distance_point_droite\", \"((2, 1), 3, 4, -20)\", 2),\n        Test(\"distance_point_droite\", \"((0, 0), 3, 4, -20)\", 4),\n        Test(\"projete\", \"((2, 1), 3, 4, -20)\", [3.2, 2.6]),\n        Test(\"instant_detection\", \"((0, 0), (1, 0), 3, (3, 4, -20), 0.01)\", 1.67, tol=0.001)],\n    8: [Test(\"proba_au_moins_une\", \"(0.08, 4)\", 1 - 0.92 ** 4),\n        Test(\"proba_au_moins_une\", \"(0.5, 1)\", 0.5),\n        Test(\"frequence_vrai_obstacle\", \"(100000)\", 0.095 / 0.167, tol=0.02)],\n    9: [Test(\"esperance\", \"([0, 2, 5], [0.6, 0.3, 0.1])\", 1.1),\n        Test(\"variance\", \"([0, 2, 5], [0.6, 0.3, 0.1])\", 2.49),\n        Test(\"ecart_type\", \"([0, 2, 5], [0.6, 0.3, 0.1])\", math.sqrt(2.49)),\n        Test(\"simuler_trajets\", \"(10000)\", 10000, comparer=lambda r, a: len(r) == a),\n        Test(\"moyenne de simuler_trajets(10000)\", \"\", 1.1, tol=0.08)],\n}\n\n\ndef _appeler(mod, t):\n    \"\"\"Renvoie le résultat de l'appel décrit par le test, évalué dans l'espace du fichier de l'élève.\"\"\"\n    espace = dict(vars(mod))\n    espace[\"math\"] = math\n    if t.fonction == \"distance_totale\" and t.appel.startswith(\"(n)\"):\n        return all(abs(mod.distance_totale(n) - n * (n + 1)) \u003c 1e-9 for n in range(51))\n    if t.fonction.startswith(\"moyenne de simuler_trajets\"):\n        tirages = mod.simuler_trajets(10000)\n        return sum(tirages) / len(tirages)\n    return eval(t.fonction + t.appel, espace)  # noqa: S307 - expressions écrites ici, pas par l'élève\n\n\ndef _charger(chemin):\n    spec = importlib.util.spec_from_file_location(\"eleve_\" + Path(chemin).stem, chemin)\n    mod = importlib.util.module_from_spec(spec)\n    sys.path.insert(0, str(Path(chemin).resolve().parent))\n    try:\n        spec.loader.exec_module(mod)\n    finally:\n        sys.path.pop(0)\n    return mod\n\n\ndef verifier(module, chemin, sortie=print):\n    \"\"\"Lance les tests du module (10 : tous) sur le fichier. Renvoie (réussis, total).\"\"\"\n    try:\n        mod = _charger(chemin)\n    except FileNotFoundError:\n        sortie(f\"Fichier introuvable : {chemin}. Crée-le avec : python -m robot_maths nouveau {module}\")\n        return 0, 0\n    except Exception as err:  # le fichier de l'élève peut contenir n'importe quelle erreur\n        sortie(f\"Le fichier ne se lance pas : {type(err).__name__} : {err}\")\n        return 0, 0\n    numeros = range(10) if module == 10 else [module]\n    ok = total = 0\n    for n in numeros:\n        if module == 10:\n            sortie(f\"\\nModule {n}\")\n        for t in TESTS[n]:\n            total += 1\n            nom = t.fonction + t.appel\n            if not hasattr(mod, t.fonction.split(\" \")[-1].split(\"(\")[0]) and not t.fonction.startswith(\"moyenne de\"):\n                sortie(f\"  [ ] {nom} : fonction absente\")\n                continue\n            try:\n                r = _appeler(mod, t)\n            except NotImplementedError:\n                sortie(f\"  [ ] {nom} : à écrire\")\n                continue\n            except Exception as err:\n                sortie(f\"  [x] {nom} : erreur {type(err).__name__} : {err}\")\n                continue\n            bon = t.comparer(r, t.attendu) if t.comparer else _proche(r, t.attendu, t.tol)\n            if bon:\n                ok += 1\n                sortie(f\"  [v] {nom}\")\n            else:\n                sortie(f\"  [x] {nom} : obtenu {r!r}, le calcul à la main donne {_joli(t.attendu)}\")\n    sortie(f\"\\n{ok} / {total} vérifications réussies.\")\n    return ok, total\n\n\ndef _joli(v):\n    if isinstance(v, float):\n        return f\"{v:.6g}\"\n    if isinstance(v, (list, tuple)):\n        return \"(\" + \", \".join(_joli(x) for x in v) + \")\"\n    return repr(v)\n",
 "sujets0": [
  {
   "id": "s0-1",
   "titre": "Sujet 0 n° 1",
   "duree": 120,
   "parties": [
    {
     "titre": "Partie 1 : automatismes (QCM, 6 points)",
     "exercices": [
      {
       "id": "s1-q1",
       "titre": "Question 1",
       "enonce": "L'inverse du double de 5 est égal à :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "2/5",
          "1/10",
          "5/2",
          "10"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "Le double de 5 est 10, son inverse est 1/10."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q2",
       "titre": "Question 2",
       "enonce": "On considère F = a + b/(cd). Lorsque a = 1/2, b = 3, c = 4 et d = −1/4, F vaut :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "−5/2",
          "−3/2",
          "5/2",
          "3/2"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "cd = 4 × (−1/4) = −1, donc b/(cd) = −3.",
        "F = 1/2 − 3 = −5/2."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q3",
       "titre": "Question 3",
       "enonce": "Le prix d'un article est multiplié par 0,975. Cela signifie que le prix a connu :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "une baisse de 2,5 %",
          "une augmentation de 97,5 %",
          "une baisse de 25 %",
          "une augmentation de 0,975 %"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "0,975 = 1 − 0,025 : baisse de 2,5 %."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q4",
       "titre": "Question 4",
       "enonce": "Un prix P augmente de 10 % puis baisse de 10 %. Le nouveau prix est P₁. On peut affirmer que :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "P₁ = P",
          "P₁ > P",
          "P₁ \u003c P",
          "cela dépend de P"
         ],
         "bon": 2
        }
       ],
       "correction": [
        "P₁ = P × 1,1 × 0,9 = 0,99 P.",
        "Un prix est positif, donc P₁ \u003c P."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q5",
       "titre": "Question 5",
       "enonce": "Un dé à 4 faces donne la face 1 avec la probabilité 0,5, la face 2 avec 1/6, la face 3 avec 0,2 et la face 4 avec x. On a :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "x = 2/15",
          "x = 2/3",
          "x = 0,4",
          "x = 0,1"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "x = 1 − 0,5 − 0,2 − 1/6 = 0,3 − 1/6 = 3/10 − 1/6 = 9/30 − 5/30 = 4/30 = 2/15."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q6",
       "titre": "Question 6",
       "enonce": "x, y et u sont des réels non nuls tels que 1/x + 1/y = 1/u. On peut affirmer que :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "u = xy/(x + y)",
          "u = (x + y)/(xy)",
          "u = xy",
          "u = x + y"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "1/x + 1/y = (y + x)/(xy), donc 1/u = (x + y)/(xy).",
        "On prend l'inverse : u = xy/(x + y)."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q7",
       "titre": "Question 7",
       "enonce": "La figure montre la parabole y = x². L'inéquation x² ≥ 10, sur ℝ, est équivalente à :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "−√10 ≤ x ≤ √10",
          "x ≤ −√10 ou x ≥ √10",
          "x ≥ √10",
          "x = √10 ou x = −√10"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "La parabole est au-dessus de la droite y = 10 à gauche de −√10 et à droite de √10.",
        "Ne pas oublier les x négatifs : (−4)² = 16 ≥ 10."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-q7"
      },
      {
       "id": "s1-q8",
       "titre": "Question 8",
       "enonce": "La droite 𝒟 est représentée sur la figure, dans un repère orthonormé. Une équation de 𝒟 est :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "y = −(3/2)x + 2",
          "y = (2/3)x + 2",
          "2x − 3y − 6 = 0",
          "x/3 + y/2 − 1 = 0"
         ],
         "bon": 3
        }
       ],
       "correction": [
        "On lit deux points : (0 ; 2) et (3 ; 0).",
        "Coefficient directeur : (0 − 2)/(3 − 0) = −2/3, ordonnée à l'origine 2 : y = −(2/3)x + 2.",
        "Vérification de la réponse d : (0 ; 2) donne 0 + 1 − 1 = 0 et (3 ; 0) donne 1 + 0 − 1 = 0."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-q8"
      },
      {
       "id": "s1-q9",
       "titre": "Question 9",
       "enonce": "f₁(x) = x² − (1 − x)², f₂(x) = x/2 − (1 + 1/√2), f₃(x) = (5 − (2/3)x)/0,7. Lesquelles sont affines ?",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "aucune",
          "toutes",
          "uniquement f₁",
          "uniquement f₂ et f₃"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "f₁(x) = x² − (1 − 2x + x²) = 2x − 1 : affine.",
        "f₂(x) = (1/2)x − (1 + 1/√2) : affine.",
        "f₃(x) = 5/0,7 − (2/(3 × 0,7))x : affine. Les trois le sont."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-q10",
       "titre": "Question 10",
       "enonce": "Une seule de ces fonctions peut être représentée par la parabole 𝒫 de la figure. Laquelle ?",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "x ↦ x² − 10",
          "x ↦ −x² − 10",
          "x ↦ −x² + 10",
          "x ↦ −x² + 10x"
         ],
         "bon": 2
        }
       ],
       "correction": [
        "La parabole est tournée vers le bas : a \u003c 0.",
        "Son sommet est sur l'axe des ordonnées, au-dessus de l'axe des abscisses : −x² + 10."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-q10"
      },
      {
       "id": "s1-q11",
       "titre": "Question 11",
       "enonce": "Les points A, B, R et S sont sur la courbe 𝒞 de f (figure). L'inéquation x × f(x) > 0 est vérifiée par :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "x_{A} et x_{B}",
          "x_{A} et x_{R}",
          "x_{A} et x_{S}",
          "x_{A}, x_{B} et x_{S}"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "x × f(x) > 0 : x et f(x) ont le même signe.",
        "A : x \u003c 0 et f(x) \u003c 0, oui. B : x \u003c 0 et f(x) > 0, non.",
        "R : x > 0 et f(x) > 0, oui. S : x > 0 et f(x) \u003c 0, non."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-q11"
      },
      {
       "id": "s1-q12",
       "titre": "Question 12",
       "enonce": "Notes 10, 8 et 16, de coefficients 1, 2 et x. Que doit valoir x pour que la moyenne m soit égale à 15 ?",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "impossible",
          "x = 10^{−3}",
          "x = 3",
          "x = 19"
         ],
         "bon": 3
        }
       ],
       "correction": [
        "m = (10 + 16 + 16x)/(3 + x).",
        "(26 + 16x) = 15(3 + x) ⇔ 26 + 16x = 45 + 15x ⇔ x = 19."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    },
    {
     "titre": "Partie 2, exercice 1 : produit scalaire et géométrie repérée",
     "exercices": [
      {
       "id": "s1-e1-1",
       "titre": "Exercice 1, question 1",
       "enonce": "OABC est un carré de côté 4 : A(4 ; 0), B(4 ; 4), C(0 ; 4), et I(4 ; 3). Donner les coordonnées de OI et OC, puis le produit scalaire OI · OC.",
       "champs": [
        {
         "type": "nombre",
         "label": "x de OI",
         "valeur": 4,
         "tol": 1e-09,
         "affiche": "4"
        },
        {
         "type": "nombre",
         "label": "y de OI",
         "valeur": 3,
         "tol": 1e-09,
         "affiche": "3"
        },
        {
         "type": "nombre",
         "label": "OI · OC",
         "valeur": 12,
         "tol": 1e-09,
         "affiche": "12"
        }
       ],
       "correction": [
        "OI(4 ; 3) et OC(0 ; 4).",
        "OI · OC = 4 × 0 + 3 × 4 = 12."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-ex1"
      },
      {
       "id": "s1-e1-2",
       "titre": "Exercice 1, question 2",
       "enonce": "H est le projeté orthogonal de C sur la droite (OI). Exprimer OI · OC avec les longueurs OH et OI, calculer OI, puis en déduire OH.",
       "champs": [
        {
         "type": "nombre",
         "label": "OI",
         "valeur": 5,
         "tol": 1e-09,
         "affiche": "5"
        },
        {
         "type": "nombre",
         "label": "OH",
         "valeur": 2.4,
         "tol": 1e-06,
         "affiche": "2,4"
        }
       ],
       "correction": [
        "H est sur [OI], donc OI · OC = OI · OH = OI × OH.",
        "OI = √(4² + 3²) = √25 = 5.",
        "5 × OH = 12, donc OH = 12/5 = 2,4."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-ex1"
      },
      {
       "id": "s1-e1-3",
       "titre": "Exercice 1, question 3",
       "enonce": "Déterminer une équation cartésienne de (CH) sous la forme 4x + 3y + c = 0. Justifier que le cercle ℰ de centre D(2 ; 2) et de rayon 0,5 a pour équation x² + y² − 4x − 4y + 7,75 = 0. Le point M(1,5 ; 2) est-il sur ℰ et sur (CH) ?",
       "champs": [
        {
         "type": "nombre",
         "label": "c",
         "valeur": -12,
         "tol": 1e-09,
         "affiche": "−12"
        },
        {
         "type": "choix",
         "label": "M est à l'intersection ?",
         "options": [
          "oui",
          "non"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "(CH) est perpendiculaire à (OI) : OI(4 ; 3) est un vecteur normal, d'où 4x + 3y + c = 0.",
        "C(0 ; 4) est sur la droite : 12 + c = 0, c = −12. Équation : 4x + 3y − 12 = 0.",
        "ℰ : (x − 2)² + (y − 2)² = 0,25 ⇔ x² − 4x + 4 + y² − 4y + 4 − 0,25 = 0 ⇔ x² + y² − 4x − 4y + 7,75 = 0.",
        "M : (1,5 − 2)² + 0² = 0,25, donc M est sur ℰ. 4 × 1,5 + 3 × 2 − 12 = 0, donc M est sur (CH).",
        "M appartient à l'intersection."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s1-ex1"
      }
     ]
    },
    {
     "titre": "Partie 2, exercice 2 : second degré, suites et dérivation",
     "exercices": [
      {
       "id": "s1-e2-1",
       "titre": "Exercice 2, question 1.a",
       "enonce": "g(x) = x² − 5x + 4. Étudier le signe de g sur ℝ : donner ses racines.",
       "champs": [
        {
         "type": "nombre",
         "label": "plus petite racine",
         "valeur": 1,
         "tol": 1e-09,
         "affiche": "1"
        },
        {
         "type": "nombre",
         "label": "plus grande racine",
         "valeur": 4,
         "tol": 1e-09,
         "affiche": "4"
        }
       ],
       "correction": [
        "Δ = 25 − 16 = 9, racines (5 − 3)/2 = 1 et (5 + 3)/2 = 4 : g(x) = (x − 1)(x − 4).",
        "a = 1 > 0 : g est positive sur ]−∞ ; 1] ∪ [4 ; +∞[ et négative sur [1 ; 4]."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-e2-2",
       "titre": "Exercice 2, question 1.b et 1.c",
       "enonce": "Aₙ est le point de la courbe de g d'abscisse n, et aₙ le coefficient directeur de (AₙA_{n+1}). Justifier que aₙ = 2n − 4, puis donner la nature de la suite (aₙ), sa raison et a₀.",
       "champs": [
        {
         "type": "choix",
         "label": "nature",
         "options": [
          "arithmétique",
          "géométrique",
          "ni l'une ni l'autre"
         ],
         "bon": 0
        },
        {
         "type": "nombre",
         "label": "raison",
         "valeur": 2,
         "tol": 1e-09,
         "affiche": "2"
        },
        {
         "type": "nombre",
         "label": "a₀",
         "valeur": -4,
         "tol": 1e-09,
         "affiche": "−4"
        }
       ],
       "correction": [
        "aₙ = (g(n + 1) − g(n)) / ((n + 1) − n) = g(n + 1) − g(n).",
        "g(n + 1) = n² + 2n + 1 − 5n − 5 + 4 = n² − 3n, et g(n) = n² − 5n + 4.",
        "aₙ = (n² − 3n) − (n² − 5n + 4) = 2n − 4.",
        "a_{n+1} − aₙ = 2 : suite arithmétique de raison 2 et de premier terme a₀ = −4."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-e2-3",
       "titre": "Exercice 2, question 2.a et 2.b",
       "enonce": "f(x) = x − 5 + 4/x sur [0,5 ; 8]. Vérifier que f(x) = g(x)/x, puis donner la position de la courbe 𝒞 par rapport à l'axe des abscisses.",
       "champs": [],
       "correction": [
        "x − 5 + 4/x = (x² − 5x + 4)/x = g(x)/x.",
        "Sur [0,5 ; 8], x > 0 : f(x) a le signe de g(x).",
        "𝒞 est au-dessus de l'axe sur [0,5 ; 1[ et ]4 ; 8], en dessous sur ]1 ; 4[, et le coupe en x = 1 et x = 4."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-e2-4",
       "titre": "Exercice 2, question 2.c et 2.d",
       "enonce": "Montrer que f'(x) = (x − 2)(x + 2)/x², puis dresser le tableau de variations de f sur [0,5 ; 8]. Donner le minimum de f et les valeurs aux bornes.",
       "champs": [
        {
         "type": "nombre",
         "label": "x du minimum",
         "valeur": 2,
         "tol": 1e-09,
         "affiche": "2"
        },
        {
         "type": "nombre",
         "label": "minimum",
         "valeur": -1,
         "tol": 1e-09,
         "affiche": "−1"
        },
        {
         "type": "nombre",
         "label": "f(0,5)",
         "valeur": 3.5,
         "tol": 1e-06,
         "affiche": "3,5"
        },
        {
         "type": "nombre",
         "label": "f(8)",
         "valeur": 3.5,
         "tol": 1e-06,
         "affiche": "3,5"
        }
       ],
       "correction": [
        "f'(x) = 1 − 4/x² = (x² − 4)/x² = (x − 2)(x + 2)/x².",
        "Sur [0,5 ; 8] : x² > 0 et x + 2 > 0, donc f'(x) a le signe de x − 2.",
        "f décroît sur [0,5 ; 2] et croît sur [2 ; 8].",
        "f(0,5) = 0,5 − 5 + 8 = 3,5 ; f(2) = 2 − 5 + 2 = −1 ; f(8) = 8 − 5 + 0,5 = 3,5."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s1-e2-5",
       "titre": "Exercice 2, question 2.e",
       "enonce": "Faire un schéma de l'allure de 𝒞 qui montre les résultats de 2.b et 2.d.",
       "champs": [],
       "correction": [
        "Points à placer : (0,5 ; 3,5), (1 ; 0), (2 ; −1) minimum, (4 ; 0), (8 ; 3,5).",
        "La courbe descend jusqu'en (2 ; −1), puis remonte ; elle passe sous l'axe entre 1 et 4."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    }
   ]
  },
  {
   "id": "s0-2",
   "titre": "Sujet 0 n° 2",
   "duree": 120,
   "parties": [
    {
     "titre": "Partie 1 : automatismes (QCM, 6 points)",
     "exercices": [
      {
       "id": "s2-q1",
       "titre": "Question 1",
       "enonce": "Avec l'arbre de la figure, on cherche p(B). On a :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "p(B) = 0,18",
          "p(B) = 0,12",
          "p(B) = 0,66",
          "p(B) = 0,3"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "p(A) = 0,4, p_{A}(B) = 0,3 ; p(Ā) = 0,6 et p_{Ā}(B) = 1 − 0,9 = 0,1.",
        "p(B) = 0,4 × 0,3 + 0,6 × 0,1 = 0,12 + 0,06 = 0,18."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s2-q1"
      },
      {
       "id": "s2-q2",
       "titre": "Question 2",
       "enonce": "Une tablette coûte 200 euros. Son prix diminue de 30 %. Le nouveau prix est :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "140 euros",
          "170 euros",
          "194 euros",
          "197 euros"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "200 × 0,7 = 140."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q3",
       "titre": "Question 3",
       "enonce": "Une réduction de 50 % suivie d'une augmentation de 50 % équivaut à :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "une réduction de 50 %",
          "une réduction de 25 %",
          "une augmentation de 25 %",
          "une augmentation de 75 %"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "0,5 × 1,5 = 0,75 = 1 − 0,25 : réduction de 25 %."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q4",
       "titre": "Question 4",
       "enonce": "Le quart des élèves d'un lycée sont internes, et la moitié des internes sont des filles. La proportion de filles internes parmi tous les élèves est :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "4 %",
          "12,5 %",
          "25 %",
          "50 %"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "1/4 × 1/2 = 1/8 = 0,125 = 12,5 %."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q5",
       "titre": "Question 5",
       "enonce": "N = 10⁷ / 5². On a :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "N = 2⁵",
          "N = 20 000",
          "N = 1/10⁵",
          "N = 4 × 10⁵"
         ],
         "bon": 3
        }
       ],
       "correction": [
        "10⁷ / 25 = 10⁷ × 4 / 100 = 4 × 10⁵."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q6",
       "titre": "Question 6",
       "enonce": "Un appareil a besoin de 7,5 × 10⁶ J pour démarrer. Sachant que 1 kWh = 3,6 × 10⁶ J, cela fait :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "0,5 kWh",
          "2,08 kWh",
          "5,3 kWh",
          "20,35 kWh"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "7,5 × 10⁶ / (3,6 × 10⁶) = 7,5 / 3,6, un peu plus de 2 (3,6 × 2 = 7,2) : 2,08 kWh."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q7",
       "titre": "Question 7",
       "enonce": "La droite d passe par A(0 ; −1) et B(2 ; 5). Son coefficient directeur vaut :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "−1/2",
          "2",
          "3",
          "1/3"
         ],
         "bon": 2
        }
       ],
       "correction": [
        "(5 − (−1))/(2 − 0) = 6/2 = 3."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q8",
       "titre": "Question 8",
       "enonce": "On a représenté une droite D (figure). La seule équation susceptible de la représenter est :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "2x − y = 0",
          "2x + y + 1 = 0",
          "y = x² − (x + 1)² + 1",
          "y = 2x − 1"
         ],
         "bon": 2
        }
       ],
       "correction": [
        "D passe par l'origine et descend.",
        "x² − (x + 1)² + 1 = x² − x² − 2x − 1 + 1 = −2x : droite passant par l'origine, de pente −2.",
        "a : pente 2, elle monte. b et d : elles ne passent pas par l'origine."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s2-q8"
      },
      {
       "id": "s2-q9",
       "titre": "Question 9",
       "enonce": "S est l'ensemble des solutions de x² = 10 sur ℝ. On a :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "S = {−5 ; 5}",
          "S = {−√5 ; √5}",
          "S = {−√10 ; √10}",
          "S = ∅"
         ],
         "bon": 2
        }
       ],
       "correction": [
        "x² = 10 ⇔ x = √10 ou x = −√10."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q10",
       "titre": "Question 10",
       "enonce": "Le tableau de signes de f(x) = (3x − 15)(x + 2) sur ℝ est :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "racines −2 et 5 ; signes + 0 − 0 +",
          "racines −2 et 5 ; signes − 0 + 0 −",
          "racines −5 et 2 ; signes + 0 − 0 +",
          "racines −5 et 2 ; signes − 0 + 0 −"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "3x − 15 = 0 ⇔ x = 5 et x + 2 = 0 ⇔ x = −2.",
        "En développant, le coefficient de x² est 3 > 0 : positif à l'extérieur des racines."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q11",
       "titre": "Question 11",
       "enonce": "La forme développée de (2x + 0,5)² est :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "4x² + x + 0,25",
          "4x² + 4x + 2",
          "4x² + 2x + 0,25",
          "4x² + 2x + 1"
         ],
         "bon": 2
        }
       ],
       "correction": [
        "(2x)² + 2 × 2x × 0,5 + 0,5² = 4x² + 2x + 0,25."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-q12",
       "titre": "Question 12",
       "enonce": "L'accélération centripète vaut a = v²/R (v et R positifs). On en tire :",
       "champs": [
        {
         "type": "choix",
         "label": "réponse",
         "options": [
          "v = aR²",
          "v = √(aR)",
          "v = √(a/R)",
          "v = a²/R"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "v² = aR, et v > 0 : v = √(aR)."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    },
    {
     "titre": "Partie 2, exercice 1 : suites",
     "exercices": [
      {
       "id": "s2-e1-1",
       "titre": "Exercice 1, question 1",
       "enonce": "En 2020, une ville compte 10 000 habitants. On modélise par u₀ = 10 000 et u_{n+1} = 1,08uₙ − 300, où uₙ est la population en 2020 + n. Que représente u₁ ? Calculer u₁.",
       "champs": [
        {
         "type": "nombre",
         "label": "u₁",
         "valeur": 10500,
         "tol": 1e-09,
         "affiche": "10500"
        }
       ],
       "correction": [
        "u₁ est la population en 2021.",
        "u₁ = 1,08 × 10 000 − 300 = 10 800 − 300 = 10 500."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-e1-2",
       "titre": "Exercice 1, question 2.a à 2.c",
       "enonce": "vₙ = uₙ − 3750. Déterminer v₀, démontrer que v_{n+1} = 1,08vₙ et donner la nature de (vₙ).",
       "champs": [
        {
         "type": "nombre",
         "label": "v₀",
         "valeur": 6250,
         "tol": 1e-09,
         "affiche": "6250"
        },
        {
         "type": "choix",
         "label": "nature",
         "options": [
          "arithmétique",
          "géométrique",
          "ni l'une ni l'autre"
         ],
         "bon": 1
        },
        {
         "type": "nombre",
         "label": "raison",
         "valeur": 1.08,
         "tol": 1e-06,
         "affiche": "1,08"
        }
       ],
       "correction": [
        "v₀ = 10 000 − 3750 = 6250.",
        "v_{n+1} = u_{n+1} − 3750 = 1,08uₙ − 300 − 3750 = 1,08uₙ − 4050.",
        "Or 4050 = 1,08 × 3750, donc v_{n+1} = 1,08(uₙ − 3750) = 1,08vₙ.",
        "(vₙ) est géométrique de raison 1,08 et de premier terme 6250."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-e1-3",
       "titre": "Exercice 1, question 2.d et 2.e",
       "enonce": "Exprimer vₙ en fonction de n, puis en déduire que uₙ = 6250 × 1,08ⁿ + 3750.",
       "champs": [],
       "correction": [
        "Suite géométrique : vₙ = v₀ × qⁿ = 6250 × 1,08ⁿ.",
        "uₙ = vₙ + 3750 = 6250 × 1,08ⁿ + 3750."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-e1-4",
       "titre": "Exercice 1, question 3",
       "enonce": "Le tableau (figure) donne uₙ pour n de 0 à 19. Une école ouvrira dès que la population atteindra 19 000 habitants, et sa construction dure deux ans. En quelle année faut-il commencer la construction ?",
       "champs": [
        {
         "type": "nombre",
         "label": "année",
         "valeur": 2030,
         "tol": 1e-09,
         "affiche": "2030"
        }
       ],
       "correction": [
        "u_{11} ≈ 18 322 \u003c 19 000 et u_{12} ≈ 19 488 ≥ 19 000.",
        "La population atteint 19 000 en 2020 + 12 = 2032.",
        "Deux ans de travaux : il faut commencer en 2030."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s2-tableur"
      }
     ]
    },
    {
     "titre": "Partie 2, exercice 2 : second degré, dérivation et exponentielle",
     "exercices": [
      {
       "id": "s2-e2-1",
       "titre": "Exercice 2, partie A",
       "enonce": "P(x) = 2x² + x − 10 sur [−5 ; 3]. Déterminer les racines de P, l'axe de symétrie de la parabole y = P(x), puis le tableau de signes de P sur [−5 ; 3].",
       "champs": [
        {
         "type": "nombre",
         "label": "plus petite racine",
         "valeur": -2.5,
         "tol": 1e-06,
         "affiche": "−2,5"
        },
        {
         "type": "nombre",
         "label": "plus grande racine",
         "valeur": 2,
         "tol": 1e-09,
         "affiche": "2"
        },
        {
         "type": "nombre",
         "label": "axe : x =",
         "valeur": -0.25,
         "tol": 1e-06,
         "affiche": "−0,25"
        }
       ],
       "correction": [
        "Δ = 1 + 80 = 81, racines (−1 − 9)/4 = −2,5 et (−1 + 9)/4 = 2.",
        "L'axe de symétrie passe par le milieu des racines : x = (−2,5 + 2)/2 = −0,25.",
        "a = 2 > 0 : P positive sur [−5 ; −2,5[ et ]2 ; 3], négative sur ]−2,5 ; 2[."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-e2-2",
       "titre": "Exercice 2, partie B, questions 1 et 2",
       "enonce": "La figure montre la courbe de f sur [−5 ; 3] ; la tangente en A, d'abscisse 2, est horizontale. Donner f'(2), puis résoudre graphiquement f'(x) \u003c 0.",
       "champs": [
        {
         "type": "nombre",
         "label": "f'(2)",
         "valeur": 0,
         "tol": 1e-09,
         "affiche": "0"
        },
        {
         "type": "nombre",
         "label": "borne gauche (environ)",
         "valeur": -2.5,
         "tol": 0.26,
         "affiche": "−2,5"
        },
        {
         "type": "nombre",
         "label": "borne droite",
         "valeur": 2,
         "tol": 0.11,
         "affiche": "2"
        }
       ],
       "correction": [
        "Tangente horizontale : f'(2) = 0.",
        "f'(x) \u003c 0 là où la courbe descend : environ sur ]−2,5 ; 2[."
       ],
       "indice": "",
       "seance": 1,
       "figure": "s2-ex2"
      },
      {
       "id": "s2-e2-3",
       "titre": "Exercice 2, partie B, question 3",
       "enonce": "f(x) = (4x² − 14x + 8)e^{0,5x}. Démontrer que f'(x) = P(x)e^{0,5x}.",
       "champs": [],
       "correction": [
        "Produit uv avec u(x) = 4x² − 14x + 8, u'(x) = 8x − 14, v(x) = e^{0,5x}, v'(x) = 0,5e^{0,5x}.",
        "f'(x) = (8x − 14)e^{0,5x} + 0,5(4x² − 14x + 8)e^{0,5x}.",
        "= (8x − 14 + 2x² − 7x + 4)e^{0,5x} = (2x² + x − 10)e^{0,5x} = P(x)e^{0,5x}."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "s2-e2-4",
       "titre": "Exercice 2, partie B, question 4",
       "enonce": "Avec la partie A, dresser le tableau de variations de f sur [−5 ; 3] (sans calculer les images).",
       "champs": [
        {
         "type": "choix",
         "label": "sur [−2,5 ; 2], f est",
         "options": [
          "croissante",
          "décroissante"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "e^{0,5x} > 0, donc f'(x) a le signe de P(x).",
        "f croît sur [−5 ; −2,5], décroît sur [−2,5 ; 2], croît sur [2 ; 3].",
        "Maximum local en −2,5, minimum local en 2."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    }
   ]
  }
 ],
 "sujets0_source": "Sujets 0 de l'épreuve anticipée de mathématiques, voie générale, spécialité (ministère de l'Éducation nationale, Éduscol)",
 "sujets0_format": [
  "Durée : 2 heures. Calculatrice interdite.",
  "Partie 1 : automatismes, 12 questions à choix multiple, 6 points, sans justification.",
  "Partie 2 : deux exercices rédigés, 14 points."
 ]
};
