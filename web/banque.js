// Fichier produit par python -m robot_maths.exporter : ne pas modifier à la main.
window.BANQUE = {
 "modules": [
  {
   "n": 0,
   "court": "Recharge",
   "titre": "Récurrence et suites, la batterie solaire",
   "robot": "Charge qui se stabilise",
   "chapitres": "Raisonnement par récurrence, suites arithmético-géométriques, limites de suites, théorèmes de convergence",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t1-e1",
     "titre": "Recharge solaire",
     "enonce": "Chaque nuit le robot consomme 20 % de sa charge, puis le panneau solaire lui rend 18 points le jour : u_{n+1} = 0,8uₙ + 18, avec u₀ = 20 (en %). Calculer u₁ et u₂.",
     "champs": [
      {
       "type": "nombre",
       "label": "u₁",
       "valeur": 34.0,
       "tol": 0.1,
       "affiche": "34"
      },
      {
       "type": "nombre",
       "label": "u₂",
       "valeur": 45.2,
       "tol": 0.1,
       "affiche": "45,2"
      }
     ],
     "correction": [
      "u₁ = 0,8 × 20 + 18 = 34.",
      "u₂ = 0,8 × 34 + 18 = 45,2."
     ],
     "indice": "Remplace uₙ par la valeur précédente, une étape à la fois.",
     "seance": 1
    },
    {
     "id": "t1-e2",
     "titre": "Suite auxiliaire",
     "enonce": "Avec u_{n+1} = 0,8uₙ + 18 et u₀ = 20, on pose vₙ = uₙ − 90. Montrer que (vₙ) est géométrique : donner sa raison et v₀.",
     "champs": [
      {
       "type": "nombre",
       "label": "raison",
       "valeur": 0.8,
       "tol": 1e-09,
       "affiche": "0,8"
      },
      {
       "type": "nombre",
       "label": "v₀",
       "valeur": -70,
       "tol": 1e-09,
       "affiche": "−70"
      }
     ],
     "correction": [
      "v_{n+1} = u_{n+1} − 90 = 0,8uₙ + 18 − 90 = 0,8uₙ − 72 = 0,8(uₙ − 90) = 0,8vₙ.",
      "Raison 0,8, premier terme v₀ = 20 − 90 = −70."
     ],
     "indice": "Écris v_{n+1} = u_{n+1} − 90, remplace u_{n+1}, puis factorise par 0,8.",
     "seance": 1
    },
    {
     "id": "t1-e3",
     "titre": "Forme explicite et limite",
     "enonce": "Avec vₙ = −70 × 0,8ⁿ et uₙ = vₙ + 90 : la suite (uₙ) converge-t-elle, et vers quelle limite ?",
     "champs": [
      {
       "type": "choix",
       "label": "(uₙ)",
       "options": [
        "converge",
        "diverge vers +∞",
        "n'a pas de limite"
       ],
       "bon": 0
      },
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 90,
       "unite": "%",
       "tol": 1e-09,
       "affiche": "90"
      }
     ],
     "correction": [
      "uₙ = 90 − 70 × 0,8ⁿ.",
      "−1 \u003c 0,8 \u003c 1, donc 0,8ⁿ tend vers 0.",
      "uₙ tend vers 90 : la charge se stabilise à 90 %."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t1-e4",
     "titre": "Récurrence : l'hérédité",
     "enonce": "On veut montrer par récurrence que uₙ ≤ 90 pour tout n. On suppose uₙ ≤ 90. Quel majorant obtient-on pour 0,8uₙ + 18 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "u_{n+1} ≤",
       "valeur": 90,
       "tol": 1e-09,
       "affiche": "90"
      }
     ],
     "correction": [
      "Initialisation : u₀ = 20 ≤ 90.",
      "Hérédité : si uₙ ≤ 90, alors 0,8uₙ ≤ 72 (0,8 > 0, le sens est conservé), donc 0,8uₙ + 18 ≤ 90.",
      "Conclusion : u_{n+1} ≤ 90 ; par récurrence, uₙ ≤ 90 pour tout entier n."
     ],
     "indice": "Multiplie l'inégalité par 0,8 (positif), puis ajoute 18.",
     "seance": 1
    },
    {
     "id": "t1-e5",
     "titre": "Limite d'un quotient",
     "enonce": "Calculer la limite de wₙ = (3n² + 1)/(n² + 2) quand n tend vers +∞.",
     "champs": [
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "Forme ∞/∞ : on factorise par n² en haut et en bas.",
      "wₙ = (3 + 1/n²)/(1 + 2/n²), et 1/n² tend vers 0.",
      "La limite est 3/1 = 3."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t1-e6",
     "titre": "Seuil avec la calculatrice",
     "enonce": "Avec uₙ = 90 − 70 × 0,8ⁿ, à partir de quel rang n la charge dépasse-t-elle 85 % (uₙ ≥ 85) ?",
     "champs": [
      {
       "type": "nombre",
       "label": "n",
       "valeur": 12,
       "tol": 1e-09,
       "affiche": "12"
      }
     ],
     "correction": [
      "uₙ ≥ 85 ⇔ 70 × 0,8ⁿ ≤ 5 ⇔ 0,8ⁿ ≤ 1/14.",
      "Tableau de valeurs : u_{11} = 83,987… et u_{12} = 85,189…",
      "Le premier rang est 12. (Avec le logarithme du module T5 : n ≥ ln(1/14)/ln(0,8) = 11,826…)"
     ],
     "indice": "Calculatrice : mode suite ou tableau de valeurs.",
     "seance": 2
    },
    {
     "id": "t1-e7",
     "titre": "Limite par point fixe",
     "enonce": "La suite définie par a_{n+1} = 0,5aₙ + 3 converge vers ℓ. Déterminer ℓ.",
     "champs": [
      {
       "type": "nombre",
       "label": "ℓ",
       "valeur": 6,
       "tol": 1e-09,
       "affiche": "6"
      }
     ],
     "correction": [
      "Si aₙ tend vers ℓ, a_{n+1} aussi, et la fonction x ↦ 0,5x + 3 est continue : ℓ = 0,5ℓ + 3.",
      "0,5ℓ = 3, donc ℓ = 6."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t1-e8",
     "titre": "Somme géométrique",
     "enonce": "Calculer S = 1 + 0,8 + 0,8² + … + 0,8⁹.",
     "champs": [
      {
       "type": "nombre",
       "label": "S",
       "valeur": 4.4631290880000005,
       "tol": 0.006,
       "affiche": "4,463…"
      }
     ],
     "correction": [
      "1 + q + … + qⁿ = (1 − q^{n+1})/(1 − q) avec q = 0,8 et n = 9.",
      "S = (1 − 0,8^{10})/0,2 = 4,463…"
     ],
     "indice": "Compte les termes : de 0,8⁰ à 0,8⁹, il y en a 10.",
     "seance": 2
    },
    {
     "id": "t1-e9",
     "titre": "Suite croissante et majorée",
     "enonce": "Une suite est croissante et majorée par 90. Que peut-on en déduire ?",
     "champs": [
      {
       "type": "choix",
       "label": "conclusion",
       "options": [
        "elle converge, vers une limite ≤ 90",
        "elle converge vers 90",
        "elle tend vers +∞"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Théorème : toute suite croissante et majorée converge.",
      "Sa limite est inférieure ou égale au majorant, mais pas forcément égale à 90 : il faut un autre argument."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Récurrence : initialisation (P(n₀) vraie), hérédité (P(n) ⇒ P(n + 1)), conclusion.",
    "u_{n+1} = auₙ + b : point fixe ℓ = aℓ + b, puis vₙ = uₙ − ℓ est géométrique de raison a.",
    "Si −1 \u003c q \u003c 1, qⁿ tend vers 0 ; si q > 1, qⁿ tend vers +∞.",
    "Croissante et majorée ⇒ converge. Décroissante et minorée ⇒ converge.",
    "Si uₙ ≤ vₙ et uₙ tend vers +∞, alors vₙ aussi (comparaison). Gendarmes : uₙ ≤ wₙ ≤ vₙ, même limite.",
    "u_{n+1} = f(uₙ) avec f continue et uₙ → ℓ : alors ℓ = f(ℓ)."
   ],
   "code": [
    "terme(n) : boucle for depuis u₀ = 20",
    "seuil(s) : boucle while, premier n tel que uₙ ≥ s",
    "Graphique des termes et de la droite y = 90"
   ],
   "reussite": "Rédiger une récurrence complète, trouver la limite d'une suite arithmético-géométrique.",
   "fichier": "terminale1.py",
   "nom": "T1",
   "squelette": "\"\"\"Module T1 : la batterie solaire, u_{n+1} = 0,8 u_n + 18 avec u_0 = 20.\n\nVérifie avec :  python -m robot_maths verifier T1\n\"\"\"\n\n\ndef terme(n):\n    \"\"\"u_n calculé par une boucle for, en partant de u_0 = 20.\"\"\"\n    raise NotImplementedError\n\n\ndef formule(n):\n    \"\"\"u_n avec la forme explicite 90 - 70 * 0.8**n.\"\"\"\n    raise NotImplementedError\n\n\ndef seuil(s):\n    \"\"\"Premier rang n tel que u_n >= s, avec une boucle while.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Afficher terme(n) et formule(n) pour n de 0 à 15 : les deux colonnes doivent être égales.\n    # Bonus : tracer les termes avec matplotlib, et la droite y = 90.\n    pass\n"
  },
  {
   "n": 1,
   "court": "Croisière",
   "titre": "Limites de fonctions, vitesse de croisière",
   "robot": "Vitesse limite, asymptotes",
   "chapitres": "Limites en un point et à l'infini, opérations, formes indéterminées, croissances comparées, asymptotes",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t2-e1",
     "titre": "Vitesse de croisière",
     "enonce": "Au démarrage, la vitesse du robot est v(t) = 3t/(t + 1) (m/s). Calculer la limite de v en +∞ et donner l'équation de l'asymptote.",
     "champs": [
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 3,
       "unite": "m/s",
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "choix",
       "label": "asymptote",
       "options": [
        "y = 3 en +∞",
        "x = 3",
        "x = −1 en +∞"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "v(t) = 3t/(t(1 + 1/t)) = 3/(1 + 1/t).",
      "1/t tend vers 0, donc v(t) tend vers 3.",
      "La droite d'équation y = 3 est asymptote horizontale en +∞."
     ],
     "indice": "Factorise par t au numérateur et au dénominateur.",
     "seance": 1
    },
    {
     "id": "t2-e2",
     "titre": "Quotient de polynômes",
     "enonce": "Calculer la limite en +∞ de f(x) = (2x² − x)/(x² + 5).",
     "champs": [
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "Factoriser par x² : f(x) = (2 − 1/x)/(1 + 5/x²).",
      "La limite est 2."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t2-e3",
     "titre": "Croissances comparées",
     "enonce": "Limite en +∞ de x e^{−x} = x/eˣ ?",
     "champs": [
      {
       "type": "choix",
       "label": "limite",
       "options": [
        "0",
        "+∞",
        "1",
        "forme indéterminée sans réponse"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Forme ∞/∞. Croissances comparées : eˣ/x tend vers +∞ en +∞.",
      "Donc x/eˣ tend vers 0."
     ],
     "indice": "L'exponentielle l'emporte sur toute puissance de x.",
     "seance": 1
    },
    {
     "id": "t2-e4",
     "titre": "Asymptote verticale",
     "enonce": "g(x) = 1/(x − 2) sur ]2 ; +∞[. Limite quand x tend vers 2 par la droite, et équation de l'asymptote ?",
     "champs": [
      {
       "type": "choix",
       "label": "limite en 2⁺",
       "options": [
        "+∞",
        "−∞",
        "0"
       ],
       "bon": 0
      },
      {
       "type": "nombre",
       "label": "asymptote x =",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "Si x > 2 et x tend vers 2, x − 2 tend vers 0 en restant positif.",
      "Donc 1/(x − 2) tend vers +∞ : la droite x = 2 est asymptote verticale."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t2-e5",
     "titre": "Forme ∞ − ∞",
     "enonce": "Limite en +∞ de eˣ − x ?",
     "champs": [
      {
       "type": "choix",
       "label": "limite",
       "options": [
        "+∞",
        "0",
        "−∞"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Forme ∞ − ∞ : factoriser par x. eˣ − x = x(eˣ/x − 1).",
      "eˣ/x tend vers +∞ (croissances comparées), donc le produit tend vers +∞."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t2-e6",
     "titre": "Un nombre dérivé déguisé",
     "enonce": "Calculer la limite en 0 de (eˣ − 1)/x.",
     "champs": [
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "C'est le taux de variation de exp entre 0 et x.",
      "Sa limite est le nombre dérivé exp'(0) = e⁰ = 1."
     ],
     "indice": "Reconnais (f(x) − f(0))/(x − 0) avec f = exp.",
     "seance": 2
    },
    {
     "id": "t2-e7",
     "titre": "En −∞",
     "enonce": "Limite en −∞ de x eˣ ?",
     "champs": [
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      }
     ],
     "correction": [
      "Croissances comparées en −∞ : x eˣ tend vers 0."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t2-e8",
     "titre": "Moteur qui se stabilise",
     "enonce": "Vitesse du moteur : v(t) = 3 − 3e^{−0,5t}. Calculer v(4), puis la limite de v en +∞.",
     "champs": [
      {
       "type": "nombre",
       "label": "v(4)",
       "valeur": 2.593994150290162,
       "unite": "m/s",
       "tol": 0.006,
       "affiche": "2,593…"
      },
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 3,
       "unite": "m/s",
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "v(4) = 3 − 3e^{−2} = 2,593… m/s.",
      "e^{−0,5t} tend vers 0 quand t tend vers +∞ : v(t) tend vers 3."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0. On factorise par le terme dominant.",
    "Quotient de polynômes en ±∞ : limite du quotient des termes de plus haut degré.",
    "Croissances comparées : eˣ/xⁿ → +∞ en +∞ ; xⁿeˣ → 0 en −∞.",
    "lim f = ℓ en ±∞ : asymptote horizontale y = ℓ. lim f = ±∞ en a : asymptote verticale x = a.",
    "(eˣ − 1)/x → 1 en 0 : c'est un nombre dérivé.",
    "Limite d'une composée : on enchaîne les limites de l'intérieur vers l'extérieur."
   ],
   "code": [
    "vitesse(t) = 3t/(t + 1)",
    "premier_t(ecart) : premier entier t tel que 3 − vitesse(t) \u003c ecart",
    "Tableau de valeurs pour t = 10, 100, 1 000"
   ],
   "reussite": "Lever une forme indéterminée, interpréter une limite en asymptote.",
   "fichier": "terminale2.py",
   "nom": "T2",
   "squelette": "\"\"\"Module T2 : vitesse de croisière, v(t) = 3t/(t + 1).\n\nVérifie avec :  python -m robot_maths verifier T2\n\"\"\"\n\n\ndef vitesse(t):\n    \"\"\"v(t) = 3t/(t + 1).\"\"\"\n    raise NotImplementedError\n\n\ndef premier_t(ecart):\n    \"\"\"Premier entier t >= 0 tel que 3 - vitesse(t) \u003c ecart.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Afficher vitesse(t) pour t = 10, 100, 1000 : vers quoi cela tend-il ?\n    pass\n"
  },
  {
   "n": 2,
   "court": "Bras",
   "titre": "Continuité et valeurs intermédiaires",
   "robot": "Le bras trouve sa position",
   "chapitres": "Continuité, théorème des valeurs intermédiaires et son corollaire, dichotomie, suites récurrentes uₙ₊₁ = f(uₙ)",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t3-e1",
     "titre": "Changement de signe",
     "enonce": "f(x) = x³ + x − 3 donne l'écart entre la position du bras et sa cible. Calculer f(1) et f(2).",
     "champs": [
      {
       "type": "nombre",
       "label": "f(1)",
       "valeur": -1,
       "tol": 1e-09,
       "affiche": "−1"
      },
      {
       "type": "nombre",
       "label": "f(2)",
       "valeur": 7,
       "tol": 1e-09,
       "affiche": "7"
      }
     ],
     "correction": [
      "f(1) = 1 + 1 − 3 = −1.",
      "f(2) = 8 + 2 − 3 = 7.",
      "f change de signe entre 1 et 2."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t3-e2",
     "titre": "Une seule solution",
     "enonce": "f(x) = x³ + x − 3. Calculer f'(x) et dire combien de solutions a f(x) = 0 sur [1 ; 2].",
     "champs": [
      {
       "type": "choix",
       "label": "f est",
       "options": [
        "strictement croissante",
        "strictement décroissante",
        "ni l'une ni l'autre"
       ],
       "bon": 0
      },
      {
       "type": "nombre",
       "label": "nombre de solutions",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "f'(x) = 3x² + 1 > 0 : f est strictement croissante sur [1 ; 2].",
      "f est continue (polynôme), f(1) = −1 \u003c 0 \u003c 7 = f(2).",
      "Corollaire du théorème des valeurs intermédiaires : une unique solution α dans [1 ; 2]."
     ],
     "indice": "Il faut trois arguments : continue, strictement monotone, 0 entre f(1) et f(2).",
     "seance": 1
    },
    {
     "id": "t3-e3",
     "titre": "Encadrer α",
     "enonce": "Avec la calculatrice, encadrer la solution α de x³ + x − 3 = 0 entre deux décimaux à 0,1 près. Donner la borne inférieure.",
     "champs": [
      {
       "type": "nombre",
       "label": "borne inférieure",
       "valeur": 1.2,
       "tol": 1e-06,
       "affiche": "1,2"
      }
     ],
     "correction": [
      "f(1,2) = −0,072 \u003c 0 et f(1,3) = 0,497 > 0.",
      "Donc 1,2 \u003c α \u003c 1,3 (α = 1,213…)."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t3-e4",
     "titre": "Limite d'une suite récurrente",
     "enonce": "a₀ = 1 et a_{n+1} = √(aₙ + 6). On admet que (aₙ) converge vers ℓ ≥ 0. Trouver ℓ.",
     "champs": [
      {
       "type": "nombre",
       "label": "ℓ",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "x ↦ √(x + 6) est continue, donc ℓ = √(ℓ + 6).",
      "ℓ² = ℓ + 6 ⇔ ℓ² − ℓ − 6 = 0 ⇔ ℓ = 3 ou ℓ = −2.",
      "ℓ ≥ 0, donc ℓ = 3."
     ],
     "indice": "Point fixe : remplace aₙ et a_{n+1} par ℓ.",
     "seance": 1
    },
    {
     "id": "t3-e5",
     "titre": "Sur [0 ; 1]",
     "enonce": "h(x) = x³ − 3x + 1. Calculer h(0), h(1), puis le nombre de solutions de h(x) = 0 sur [0 ; 1].",
     "champs": [
      {
       "type": "nombre",
       "label": "h(0)",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "h(1)",
       "valeur": -1,
       "tol": 1e-09,
       "affiche": "−1"
      },
      {
       "type": "nombre",
       "label": "solutions",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "h'(x) = 3x² − 3 = 3(x − 1)(x + 1) \u003c 0 sur [0 ; 1[ : h strictement décroissante.",
      "h(0) = 1 > 0 et h(1) = −1 \u003c 0, h continue : une unique solution."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t3-e6",
     "titre": "Dichotomie à la main",
     "enonce": "Pour encadrer √2, on applique 3 étapes de dichotomie à g(x) = x² − 2 sur [1 ; 2] (on coupe en deux et on garde la moitié où g change de signe). Donner l'intervalle obtenu.",
     "champs": [
      {
       "type": "nombre",
       "label": "a",
       "valeur": 1.375,
       "tol": 1e-06,
       "affiche": "1,375"
      },
      {
       "type": "nombre",
       "label": "b",
       "valeur": 1.5,
       "tol": 1e-06,
       "affiche": "1,5"
      }
     ],
     "correction": [
      "Milieu 1,5 : g(1,5) = 0,25 > 0, on garde [1 ; 1,5].",
      "Milieu 1,25 : g(1,25) = −0,4375 \u003c 0, on garde [1,25 ; 1,5].",
      "Milieu 1,375 : g(1,375) = −0,109… \u003c 0, on garde [1,375 ; 1,5]."
     ],
     "indice": "À chaque étape, calcule g au milieu et regarde son signe.",
     "seance": 2
    },
    {
     "id": "t3-e7",
     "titre": "Point fixe avec un quotient",
     "enonce": "u_{n+1} = uₙ/2 + 1/uₙ, u₀ = 2. La suite converge vers ℓ > 0. Trouver ℓ.",
     "champs": [
      {
       "type": "nombre",
       "label": "ℓ",
       "valeur": 1.4142135623730951,
       "tol": 0.006,
       "affiche": "1,414…"
      }
     ],
     "correction": [
      "ℓ = ℓ/2 + 1/ℓ ⇔ ℓ/2 = 1/ℓ ⇔ ℓ² = 2.",
      "ℓ > 0, donc ℓ = √2 = 1,414…"
     ],
     "indice": "Multiplie par ℓ pour te débarrasser du quotient.",
     "seance": 2
    },
    {
     "id": "t3-e8",
     "titre": "Lire un tableau de variations",
     "enonce": "k est continue et strictement décroissante sur [0 ; 4], avec k(0) = 5 et k(4) = −3. Combien de solutions ont k(x) = 0 et k(x) = 6 sur [0 ; 4] ?",
     "champs": [
      {
       "type": "nombre",
       "label": "k(x) = 0",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "k(x) = 6",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      }
     ],
     "correction": [
      "0 est entre −3 et 5 : une unique solution (continue et strictement monotone).",
      "6 > 5 = maximum de k : aucune solution."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Fonctions de référence, sommes, produits, quotients, composées : continues là où elles sont définies.",
    "TVI : f continue sur [a ; b], k entre f(a) et f(b) ⇒ f(x) = k a au moins une solution.",
    "Corollaire : si de plus f est strictement monotone, la solution est unique.",
    "Rédaction : continue + strictement monotone + k entre f(a) et f(b).",
    "Dichotomie : on coupe en deux, on garde la moitié où f change de signe ; après k étapes, largeur (b − a)/2ᵏ.",
    "u_{n+1} = f(uₙ), f continue, uₙ → ℓ ⇒ ℓ = f(ℓ)."
   ],
   "code": [
    "dichotomie(f, a, b, precision) qui renvoie (a, b)",
    "nombre_etapes(a, b, precision)",
    "Encadrer la solution de x³ + x − 3 = 0 à 0,001 près"
   ],
   "reussite": "Rédiger le corollaire du TVI, encadrer une solution par dichotomie.",
   "fichier": "terminale3.py",
   "nom": "T3",
   "squelette": "\"\"\"Module T3 : le bras cherche sa position, par dichotomie.\n\nVérifie avec :  python -m robot_maths verifier T3\n\"\"\"\n\n\ndef dichotomie(f, a, b, precision):\n    \"\"\"f continue, f(a) et f(b) de signes contraires.\n    Renvoie (a, b) : un intervalle de largeur \u003c= precision qui contient une solution de f(x) = 0.\"\"\"\n    raise NotImplementedError\n\n\ndef nombre_etapes(a, b, precision):\n    \"\"\"Nombre d'étapes de dichotomie pour passer de [a ; b] à une largeur \u003c= precision.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Encadrer la solution de x**3 + x - 3 = 0 dans [1 ; 2] à 0,001 près.\n    pass\n"
  },
  {
   "n": 3,
   "court": "Accélération",
   "titre": "Dérivation et convexité, accélération",
   "robot": "Vitesse maximale du robot",
   "chapitres": "Dérivée d'une composée, dérivée seconde, convexité, point d'inflexion, position courbe-tangente",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t4-e1",
     "titre": "Dérivée de e^{u}",
     "enonce": "f(x) = e^{x²}. Calculer f'(1).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(1)",
       "valeur": 5.43656365691809,
       "tol": 0.006,
       "affiche": "5,436…"
      }
     ],
     "correction": [
      "(e^{u})' = u' e^{u} avec u(x) = x², u'(x) = 2x.",
      "f'(x) = 2x e^{x²}, f'(1) = 2e = 5,436…"
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t4-e2",
     "titre": "Dérivée de √u",
     "enonce": "g(x) = √(2x + 1). Calculer g'(4).",
     "champs": [
      {
       "type": "nombre",
       "label": "g'(4)",
       "valeur": 0.3333333333333333,
       "tol": 0.006,
       "affiche": "0,333…"
      }
     ],
     "correction": [
      "(√u)' = u'/(2√u) avec u(x) = 2x + 1, u'(x) = 2.",
      "g'(x) = 2/(2√(2x + 1)) = 1/√(2x + 1).",
      "g'(4) = 1/√9 = 1/3."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t4-e3",
     "titre": "Dérivée de uⁿ",
     "enonce": "h(x) = (3x − 1)⁵. Calculer h'(0).",
     "champs": [
      {
       "type": "nombre",
       "label": "h'(0)",
       "valeur": 15,
       "tol": 1e-09,
       "affiche": "15"
      }
     ],
     "correction": [
      "(uⁿ)' = n u' u^{n−1}.",
      "h'(x) = 5 × 3 × (3x − 1)⁴ = 15(3x − 1)⁴.",
      "h'(0) = 15 × (−1)⁴ = 15."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t4-e4",
     "titre": "Point d'inflexion",
     "enonce": "f(x) = x³ − 3x² + 2. Calculer f''(x), l'abscisse du point d'inflexion et la convexité sur [1 ; +∞[.",
     "champs": [
      {
       "type": "nombre",
       "label": "abscisse",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "choix",
       "label": "sur [1 ; +∞[, f est",
       "options": [
        "convexe",
        "concave"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "f'(x) = 3x² − 6x, f''(x) = 6x − 6.",
      "f'' s'annule en 1 en changeant de signe : point d'inflexion d'abscisse 1.",
      "f'' ≥ 0 sur [1 ; +∞[ : f est convexe."
     ],
     "indice": "Convexe : f'' ≥ 0 ; concave : f'' ≤ 0.",
     "seance": 1
    },
    {
     "id": "t4-e5",
     "titre": "Accélération du robot",
     "enonce": "Position : x(t) = −t³ + 6t² pour t ∈ [0 ; 5]. La vitesse est x'(t), l'accélération x''(t). À quel instant la vitesse est-elle maximale, et quelle est cette vitesse ?",
     "champs": [
      {
       "type": "nombre",
       "label": "t",
       "valeur": 2,
       "unite": "s",
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "vitesse max",
       "valeur": 12,
       "unite": "m/s",
       "tol": 1e-09,
       "affiche": "12"
      }
     ],
     "correction": [
      "x'(t) = −3t² + 12t et x''(t) = −6t + 12.",
      "x'' > 0 avant 2 et x'' \u003c 0 après : la vitesse croît puis décroît.",
      "Vitesse maximale x'(2) = −12 + 24 = 12 m/s ; t = 2 est l'abscisse du point d'inflexion de x."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t4-e6",
     "titre": "Inflexion de x e^{−x}",
     "enonce": "f(x) = x e^{−x}. Montrer que f''(x) = (x − 2)e^{−x} et donner l'abscisse du point d'inflexion.",
     "champs": [
      {
       "type": "nombre",
       "label": "abscisse",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "f'(x) = e^{−x} − x e^{−x} = (1 − x)e^{−x}.",
      "f''(x) = −e^{−x} − (1 − x)e^{−x} = (x − 2)e^{−x}.",
      "e^{−x} > 0 : f'' change de signe en 2."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t4-e7",
     "titre": "Convexité et tangente",
     "enonce": "exp est convexe et sa tangente en 0 est y = x + 1. Que peut-on en déduire ?",
     "champs": [
      {
       "type": "choix",
       "label": "pour tout x",
       "options": [
        "eˣ ≥ x + 1",
        "eˣ ≤ x + 1",
        "eˣ = x + 1"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Une fonction convexe a sa courbe au-dessus de ses tangentes.",
      "Donc eˣ ≥ x + 1 pour tout réel x."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t4-e8",
     "titre": "Composée affine",
     "enonce": "f(x) = e^{−2x + 1}. Calculer f'(0).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(0)",
       "valeur": -5.43656365691809,
       "tol": 0.006,
       "affiche": "−5,436…"
      }
     ],
     "correction": [
      "(e^{ax+b})' = a e^{ax+b}.",
      "f'(x) = −2e^{−2x+1}, f'(0) = −2e = −5,436…"
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "(g(ax + b))' = a g'(ax + b) ; (e^{u})' = u' e^{u} ; (uⁿ)' = n u' u^{n−1} ; (√u)' = u'/(2√u).",
    "f'' = (f')'. f convexe sur I ⇔ f'' ≥ 0 ⇔ f' croissante ⇔ courbe au-dessus de ses tangentes.",
    "Concave : f'' ≤ 0, courbe sous ses tangentes.",
    "Point d'inflexion : f'' s'annule en changeant de signe, la courbe traverse sa tangente.",
    "Position : x(t) ; vitesse : x'(t) ; accélération : x''(t)."
   ],
   "code": [
    "derivee_num(f, x, h) : (f(x + h) − f(x − h))/(2h)",
    "derivee_seconde_num(f, x, h)",
    "inflexion(f, a, b, pas) : premier point où f'' change de signe"
   ],
   "reussite": "Dériver une composée, étudier la convexité, trouver un point d'inflexion.",
   "fichier": "terminale4.py",
   "nom": "T4",
   "squelette": "\"\"\"Module T4 : accélération, dérivées approchées.\n\nVérifie avec :  python -m robot_maths verifier T4\n\"\"\"\n\n\ndef derivee_num(f, x, h):\n    \"\"\"Approximation de f'(x) : (f(x + h) - f(x - h)) / (2h).\"\"\"\n    raise NotImplementedError\n\n\ndef derivee_seconde_num(f, x, h):\n    \"\"\"Approximation de f''(x) : (f(x + h) - 2f(x) + f(x - h)) / h**2.\"\"\"\n    raise NotImplementedError\n\n\ndef inflexion(f, a, b, pas):\n    \"\"\"Premier x = a, a + pas, ... (avant b) où f'' change de signe entre x et x + pas.\n    Utilise derivee_seconde_num avec h = 0.001. Renvoie None s'il n'y en a pas.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    position = lambda t: -t**3 + 6 * t**2\n    # La vitesse maximale est au point d'inflexion de la position : compare avec le calcul à la main (t = 2).\n    pass\n"
  },
  {
   "n": 4,
   "court": "Autonomie",
   "titre": "Logarithme népérien, autonomie de la batterie",
   "robot": "Temps de décharge",
   "chapitres": "ln, réciproque de exp, propriétés algébriques, équations et inéquations, dérivée, limites, croissances comparées",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t5-e1",
     "titre": "Équation exponentielle",
     "enonce": "Résoudre eˣ = 5.",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 1.6094379124341003,
       "tol": 0.006,
       "affiche": "1,609…"
      }
     ],
     "correction": [
      "ln est la réciproque de exp : eˣ = 5 ⇔ x = ln 5.",
      "ln 5 = 1,609…"
     ],
     "indice": "Tu peux taper ln5 dans la case.",
     "seance": 1
    },
    {
     "id": "t5-e2",
     "titre": "Propriétés du logarithme",
     "enonce": "Écrire ln 8 et ln(1/4) sous la forme k ln 2.",
     "champs": [
      {
       "type": "nombre",
       "label": "ln 8 = k ln 2, k",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      },
      {
       "type": "nombre",
       "label": "ln(1/4) = k ln 2, k",
       "valeur": -2,
       "tol": 1e-09,
       "affiche": "−2"
      }
     ],
     "correction": [
      "ln(aⁿ) = n ln a : ln 8 = ln(2³) = 3 ln 2.",
      "ln(1/a) = −ln a : ln(1/4) = −ln(2²) = −2 ln 2."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t5-e3",
     "titre": "Autonomie de la batterie",
     "enonce": "La charge vaut 100 × 0,98ⁿ (%) au cycle n. Avec ln, trouver le premier cycle où elle passe sous 20 %.",
     "champs": [
      {
       "type": "nombre",
       "label": "n",
       "valeur": 80,
       "tol": 1e-09,
       "affiche": "80"
      }
     ],
     "correction": [
      "0,98ⁿ \u003c 0,2 ⇔ n ln 0,98 \u003c ln 0,2 (ln est croissante).",
      "ln 0,98 \u003c 0 : on divise et le sens change, n > ln 0,2 / ln 0,98 = 79,664…",
      "Premier entier : 80."
     ],
     "indice": "Attention : ln 0,98 est négatif.",
     "seance": 1
    },
    {
     "id": "t5-e4",
     "titre": "Dérivée de ln u",
     "enonce": "f(x) = ln(x² + 1). Calculer f'(1).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(1)",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "(ln u)' = u'/u.",
      "f'(x) = 2x/(x² + 1), f'(1) = 2/2 = 1."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t5-e5",
     "titre": "Équation avec ln",
     "enonce": "Résoudre ln(2x − 1) = 0 sur ]1/2 ; +∞[.",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "ln a = 0 ⇔ a = 1.",
      "2x − 1 = 1 ⇔ x = 1, qui est bien dans ]1/2 ; +∞[."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t5-e6",
     "titre": "Minimum de x ln x − x",
     "enonce": "f(x) = x ln x − x sur ]0 ; +∞[. Calculer f'(x), puis le minimum de f.",
     "champs": [
      {
       "type": "nombre",
       "label": "x du minimum",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "minimum",
       "valeur": -1,
       "tol": 1e-09,
       "affiche": "−1"
      }
     ],
     "correction": [
      "f'(x) = ln x + x × 1/x − 1 = ln x.",
      "ln x \u003c 0 sur ]0 ; 1[, > 0 sur ]1 ; +∞[ : minimum en 1.",
      "f(1) = 0 − 1 = −1."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t5-e7",
     "titre": "Croissances comparées avec ln",
     "enonce": "Limites de ln(x)/x en +∞ et de x ln x en 0 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "ln(x)/x en +∞",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      },
      {
       "type": "nombre",
       "label": "x ln x en 0",
       "valeur": 0,
       "tol": 1e-09,
       "affiche": "0"
      }
     ],
     "correction": [
      "Croissances comparées : x l'emporte sur ln x, les deux limites valent 0."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t5-e8",
     "titre": "Demi-vie",
     "enonce": "La charge suit C(t) = C₀ e^{−0,05t} (t en heures). Au bout de combien de temps vaut-elle C₀/2 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "t",
       "valeur": 13.862943611198904,
       "tol": 0.01,
       "unite": "h",
       "affiche": "13,862…"
      }
     ],
     "correction": [
      "e^{−0,05t} = 1/2 ⇔ −0,05t = ln(1/2) = −ln 2.",
      "t = ln 2 / 0,05 = 13,862… h."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t5-e9",
     "titre": "Concavité de ln",
     "enonce": "ln est concave et sa tangente en 1 est y = x − 1. Que peut-on en déduire ?",
     "champs": [
      {
       "type": "choix",
       "label": "pour tout x > 0",
       "options": [
        "ln x ≤ x − 1",
        "ln x ≥ x − 1"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "Concave : la courbe est sous ses tangentes.",
      "ln x ≤ x − 1 pour tout x > 0."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "Pour a > 0 : eˣ = a ⇔ x = ln a. ln 1 = 0, ln e = 1.",
    "ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a ; ln √a = (ln a)/2.",
    "ln est strictement croissante : ln a \u003c ln b ⇔ a \u003c b (a, b > 0).",
    "(ln x)' = 1/x ; (ln u)' = u'/u.",
    "qⁿ \u003c s avec 0 \u003c q \u003c 1 : n > ln s / ln q (on divise par ln q \u003c 0, le sens change).",
    "Croissances comparées : ln(x)/x → 0 en +∞ ; x ln x → 0 en 0."
   ],
   "code": [
    "rang_seuil_boucle(q, s) : boucle while",
    "rang_seuil_ln(q, s) avec math.log et math.floor",
    "demi_vie(k) pour C(t) = C₀ e^{−kt}"
   ],
   "reussite": "Résoudre une équation ou une inéquation avec ln, étudier une fonction avec ln.",
   "fichier": "terminale5.py",
   "nom": "T5",
   "squelette": "\"\"\"Module T5 : autonomie de la batterie, avec le logarithme.\n\nVérifie avec :  python -m robot_maths verifier T5\n\"\"\"\nimport math\n\n\ndef rang_seuil_boucle(q, s):\n    \"\"\"Premier n tel que q**n \u003c s (0 \u003c q \u003c 1, 0 \u003c s \u003c 1), avec une boucle while.\"\"\"\n    raise NotImplementedError\n\n\ndef rang_seuil_ln(q, s):\n    \"\"\"Le même n, sans boucle : n > ln(s)/ln(q), avec math.log et math.floor.\"\"\"\n    raise NotImplementedError\n\n\ndef demi_vie(k):\n    \"\"\"Temps t tel que e^(-k t) = 1/2.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Comparer rang_seuil_boucle et rang_seuil_ln pour plusieurs valeurs de q et s.\n    pass\n"
  },
  {
   "n": 5,
   "court": "Bras oscillant",
   "titre": "Fonctions trigonométriques, bras oscillant",
   "robot": "Angle et vitesse du bras",
   "chapitres": "Fonctions cos et sin, dérivées, parité, périodicité, équations, limite de sin(x)/x",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t6-e1",
     "titre": "Dérivée de sin(ax)",
     "enonce": "f(x) = sin(3x). Calculer f'(0).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(0)",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "(sin(ax + b))' = a cos(ax + b).",
      "f'(x) = 3 cos(3x), f'(0) = 3."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t6-e2",
     "titre": "Période du bras",
     "enonce": "L'angle du bras est θ(t) = (π/4) cos(2t). Quelle est la période de θ ?",
     "champs": [
      {
       "type": "nombre",
       "label": "période",
       "valeur": 3.141592653589793,
       "tol": 0.006,
       "affiche": "3,141…"
      }
     ],
     "correction": [
      "cos(2(t + T)) = cos(2t + 2T) : il faut 2T = 2π.",
      "T = π = 3,141… Tape pi dans la case."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t6-e3",
     "titre": "Équation cos x = 1/2",
     "enonce": "Résoudre cos x = 1/2 sur [0 ; 2π[.",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite",
       "valeur": 1.0471975511965976,
       "tol": 0.006,
       "affiche": "1,047…"
      },
      {
       "type": "nombre",
       "label": "plus grande",
       "valeur": 5.235987755982989,
       "tol": 0.006,
       "affiche": "5,235…"
      }
     ],
     "correction": [
      "cos(π/3) = 1/2.",
      "Sur le cercle, l'autre solution est symétrique : −π/3, soit 5π/3 dans [0 ; 2π[."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t6-e4",
     "titre": "Parité",
     "enonce": "f(x) = x sin x. f est-elle paire, impaire, ou ni l'une ni l'autre ?",
     "champs": [
      {
       "type": "choix",
       "label": "f est",
       "options": [
        "paire",
        "impaire",
        "ni l'une ni l'autre"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "f(−x) = (−x) sin(−x) = (−x)(−sin x) = x sin x = f(x).",
      "f est paire."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t6-e5",
     "titre": "Vitesse angulaire",
     "enonce": "θ(t) = (π/4) cos(2t). Calculer θ'(t) et la plus grande valeur de |θ'(t)|.",
     "champs": [
      {
       "type": "nombre",
       "label": "max |θ'|",
       "valeur": 1.5707963267948966,
       "unite": "rad/s",
       "tol": 0.006,
       "affiche": "1,570…"
      },
      {
       "type": "nombre",
       "label": "premier instant",
       "valeur": 0.7853981633974483,
       "unite": "s",
       "tol": 0.006,
       "affiche": "0,785…"
      }
     ],
     "correction": [
      "θ'(t) = (π/4) × (−2 sin(2t)) = −(π/2) sin(2t).",
      "|sin(2t)| ≤ 1 : |θ'(t)| ≤ π/2, atteint quand sin(2t) = ±1.",
      "Premier instant : 2t = π/2, t = π/4."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t6-e6",
     "titre": "Limite classique",
     "enonce": "Limite en 0 de sin(x)/x ?",
     "champs": [
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "Taux de variation de sin entre 0 et x.",
      "La limite est sin'(0) = cos 0 = 1."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t6-e7",
     "titre": "Équation sin x = √2/2",
     "enonce": "Résoudre sin x = √2/2 sur ]−π ; π].",
     "champs": [
      {
       "type": "nombre",
       "label": "plus petite",
       "valeur": 0.7853981633974483,
       "tol": 0.006,
       "affiche": "0,785…"
      },
      {
       "type": "nombre",
       "label": "plus grande",
       "valeur": 2.356194490192345,
       "tol": 0.006,
       "affiche": "2,356…"
      }
     ],
     "correction": [
      "sin(π/4) = √2/2.",
      "sin(π − x) = sin x : l'autre solution est π − π/4 = 3π/4."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t6-e8",
     "titre": "Dérivée de cos²",
     "enonce": "f(x) = cos² x. Calculer f'(π/4).",
     "champs": [
      {
       "type": "nombre",
       "label": "f'(π/4)",
       "valeur": -1,
       "tol": 1e-09,
       "affiche": "−1"
      }
     ],
     "correction": [
      "(u²)' = 2u'u avec u = cos, u' = −sin.",
      "f'(x) = −2 sin x cos x.",
      "f'(π/4) = −2 × √2/2 × √2/2 = −1."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "cos' = −sin ; sin' = cos ; (cos(ax + b))' = −a sin(ax + b) ; (sin(ax + b))' = a cos(ax + b).",
    "cos est paire, sin est impaire ; période 2π. cos(ωt) a pour période 2π/ω.",
    "cos x = cos a ⇔ x = a + 2kπ ou x = −a + 2kπ.",
    "sin x = sin a ⇔ x = a + 2kπ ou x = π − a + 2kπ.",
    "sin(x)/x → 1 en 0.",
    "cos(π/6) = √3/2, cos(π/4) = √2/2, cos(π/3) = 1/2 ; sin(π/6) = 1/2, sin(π/4) = √2/2, sin(π/3) = √3/2."
   ],
   "code": [
    "angle_bras(t) = (π/4) cos(2t)",
    "vitesse_angulaire(t) avec la formule de la dérivée",
    "instant_max(pas) : premier t de [0 ; π/2] où |vitesse_angulaire| est maximale"
   ],
   "reussite": "Dériver une fonction trigonométrique, résoudre cos x = a ou sin x = a sur un intervalle.",
   "fichier": "terminale6.py",
   "nom": "T6",
   "squelette": "\"\"\"Module T6 : le bras oscillant, theta(t) = (pi/4) cos(2t).\n\nVérifie avec :  python -m robot_maths verifier T6\n\"\"\"\nimport math\n\n\ndef angle_bras(t):\n    \"\"\"theta(t) = (pi/4) cos(2t), en radians.\"\"\"\n    raise NotImplementedError\n\n\ndef vitesse_angulaire(t):\n    \"\"\"theta'(t), avec la formule de la dérivée trouvée à la main.\"\"\"\n    raise NotImplementedError\n\n\ndef instant_max(pas):\n    \"\"\"Premier t = 0, pas, 2*pas, ... dans [0 ; pi/2] où |vitesse_angulaire(t)| est la plus grande.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Tracer angle_bras et vitesse_angulaire sur [0 ; 2pi] avec matplotlib.\n    pass\n"
  },
  {
   "n": 6,
   "court": "Moteur",
   "titre": "Primitives et équations différentielles",
   "robot": "Refroidissement du moteur",
   "chapitres": "Primitives, équations y' = f, y' = ay, y' = ay + b, condition initiale, méthode d'Euler",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t7-e1",
     "titre": "Primitive d'un polynôme",
     "enonce": "F est la primitive de f(x) = 3x² + 2x telle que F(0) = 0. Calculer F(1).",
     "champs": [
      {
       "type": "nombre",
       "label": "F(1)",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "F(x) = x³ + x² + c, et F(0) = 0 donne c = 0.",
      "F(1) = 1 + 1 = 2."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t7-e2",
     "titre": "y' = ay",
     "enonce": "y' = −0,1y avec y(0) = 50. Calculer y(10).",
     "champs": [
      {
       "type": "nombre",
       "label": "y(10)",
       "valeur": 18.393972058572118,
       "tol": 0.1,
       "affiche": "18,393…"
      }
     ],
     "correction": [
      "Solutions de y' = ay : y(t) = C e^{at}.",
      "y(0) = C = 50 : y(t) = 50e^{−0,1t}.",
      "y(10) = 50e^{−1} = 18,393…"
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t7-e3",
     "titre": "Refroidissement du moteur",
     "enonce": "La température du moteur vérifie θ' = −0,1(θ − 20), θ(0) = 80 (°C, t en minutes). On admet θ(t) = 20 + 60e^{−0,1t}. Calculer θ(10) et la limite de θ.",
     "champs": [
      {
       "type": "nombre",
       "label": "θ(10)",
       "valeur": 42.07276647028654,
       "unite": "°C",
       "tol": 0.1,
       "affiche": "42,072…"
      },
      {
       "type": "nombre",
       "label": "limite",
       "valeur": 20,
       "unite": "°C",
       "tol": 1e-09,
       "affiche": "20"
      }
     ],
     "correction": [
      "θ(10) = 20 + 60e^{−1} = 42,072… °C.",
      "e^{−0,1t} tend vers 0 : le moteur revient à 20 °C, la température de la pièce."
     ],
     "indice": "Vérifie aussi que θ(0) = 20 + 60 = 80.",
     "seance": 1
    },
    {
     "id": "t7-e4",
     "titre": "Solution constante",
     "enonce": "Quelle est la solution constante de y' = 2y + 6 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "y =",
       "valeur": -3,
       "tol": 1e-09,
       "affiche": "−3"
      }
     ],
     "correction": [
      "Constante : y' = 0, donc 0 = 2y + 6.",
      "y = −3. Les solutions sont y(t) = C e^{2t} − 3."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t7-e5",
     "titre": "Primitive de e^{2x}",
     "enonce": "F est la primitive de e^{2x} telle que F(0) = 0. Calculer F(1).",
     "champs": [
      {
       "type": "nombre",
       "label": "F(1)",
       "valeur": 3.194528049465325,
       "tol": 0.006,
       "affiche": "3,194…"
      }
     ],
     "correction": [
      "Une primitive de e^{ax} est e^{ax}/a : F(x) = e^{2x}/2 + c.",
      "F(0) = 1/2 + c = 0, c = −1/2.",
      "F(1) = (e² − 1)/2 = 3,194…"
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t7-e6",
     "titre": "Reconnaître u' e^{u}",
     "enonce": "Une primitive de f(x) = 2x e^{x²} est F. Calculer F(1) − F(0).",
     "champs": [
      {
       "type": "nombre",
       "label": "F(1) − F(0)",
       "valeur": 1.718281828459045,
       "tol": 0.006,
       "affiche": "1,718…"
      }
     ],
     "correction": [
      "f = u' e^{u} avec u(x) = x² : F(x) = e^{x²}.",
      "F(1) − F(0) = e − 1 = 1,718…"
     ],
     "indice": "Le facteur 2x est la dérivée de x².",
     "seance": 2
    },
    {
     "id": "t7-e7",
     "titre": "Quand le moteur est-il froid ?",
     "enonce": "θ(t) = 20 + 60e^{−0,1t}. À partir de quel instant θ(t) ≤ 30 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "t",
       "valeur": 17.91759469228055,
       "tol": 0.01,
       "unite": "min",
       "affiche": "17,917…"
      }
     ],
     "correction": [
      "60e^{−0,1t} ≤ 10 ⇔ e^{−0,1t} ≤ 1/6 ⇔ −0,1t ≤ −ln 6.",
      "t ≥ 10 ln 6 = 17,917… min."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t7-e8",
     "titre": "Charge RC en équation différentielle",
     "enonce": "La tension vérifie u' + u = 5 et u(0) = 0. Résoudre, puis calculer u(2).",
     "champs": [
      {
       "type": "nombre",
       "label": "u(2)",
       "valeur": 4.323323583816936,
       "unite": "V",
       "tol": 0.006,
       "affiche": "4,323…"
      }
     ],
     "correction": [
      "u' = −u + 5 : u(t) = C e^{−t} + 5.",
      "u(0) = C + 5 = 0, C = −5 : u(t) = 5(1 − e^{−t}).",
      "u(2) = 5(1 − e^{−2}) = 4,323… V."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "F primitive de f : F' = f. Deux primitives diffèrent d'une constante.",
    "Primitives : xⁿ → x^{n+1}/(n + 1) ; 1/x → ln x ; e^{ax} → e^{ax}/a ; u' e^{u} → e^{u} ; u' uⁿ → u^{n+1}/(n + 1) ; u'/u → ln u (u > 0).",
    "y' = ay : y(t) = C e^{at}.",
    "y' = ay + b (a ≠ 0) : y(t) = C e^{at} − b/a. La constante C vient de la condition initiale.",
    "Euler : y(t + h) ≈ y(t) + h y'(t)."
   ],
   "code": [
    "theta_exacte(t) = 20 + 60e^{−0,1t}",
    "euler(f, y0, t_fin, pas) pour y' = f(t, y)",
    "instant_seuil(s, pas) : premier t où θ ≤ s"
   ],
   "reussite": "Résoudre y' = ay + b avec une condition initiale, trouver une primitive.",
   "fichier": "terminale7.py",
   "nom": "T7",
   "squelette": "\"\"\"Module T7 : refroidissement du moteur, theta' = -0,1(theta - 20), theta(0) = 80.\n\nVérifie avec :  python -m robot_maths verifier T7\n\"\"\"\nimport math\n\n\ndef theta_exacte(t):\n    \"\"\"La solution trouvée à la main : 20 + 60 e^(-0,1 t).\"\"\"\n    raise NotImplementedError\n\n\ndef euler(f, y0, t_fin, pas):\n    \"\"\"Méthode d'Euler pour y' = f(t, y), y(0) = y0 : y(t + pas) = y(t) + pas * f(t, y(t)).\n    Renvoie la valeur approchée de y(t_fin). Fais round(t_fin / pas) étapes.\"\"\"\n    raise NotImplementedError\n\n\ndef instant_seuil(s, pas):\n    \"\"\"Premier t = 0, pas, 2*pas, ... tel que theta_exacte(t) \u003c= s.\n    Conseil : calcule t = k * pas plutôt que d'ajouter pas à chaque tour.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    f = lambda t, y: -0.1 * (y - 20)\n    # Comparer euler(f, 80, 10, pas) à theta_exacte(10) pour pas = 1, 0.1, 0.01.\n    pass\n"
  },
  {
   "n": 7,
   "court": "Distance",
   "titre": "Calcul intégral, distance parcourue",
   "robot": "Distance, énergie, valeur moyenne",
   "chapitres": "Intégrale et aire, intégrale et primitive, linéarité, relation de Chasles, positivité, intégration par parties, valeur moyenne",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t8-e1",
     "titre": "Intégrale d'un polynôme",
     "enonce": "Calculer ∫₀² 3t² dt.",
     "champs": [
      {
       "type": "nombre",
       "label": "intégrale",
       "valeur": 8,
       "tol": 1e-09,
       "affiche": "8"
      }
     ],
     "correction": [
      "Une primitive de 3t² est t³.",
      "[t³]₀² = 8 − 0 = 8."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t8-e2",
     "titre": "Distance parcourue",
     "enonce": "La vitesse du robot est v(t) = 2t + 1 (m/s). Quelle distance parcourt-il entre t = 0 et t = 3 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "distance",
       "valeur": 12,
       "unite": "m",
       "tol": 1e-09,
       "affiche": "12"
      }
     ],
     "correction": [
      "Distance = ∫₀³ v(t) dt (v ≥ 0).",
      "Primitive t² + t : (9 + 3) − 0 = 12 m."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t8-e3",
     "titre": "Valeur moyenne",
     "enonce": "Valeur moyenne de v(t) = t² sur [0 ; 3] ?",
     "champs": [
      {
       "type": "nombre",
       "label": "moyenne",
       "valeur": 3,
       "tol": 1e-09,
       "affiche": "3"
      }
     ],
     "correction": [
      "μ = (1/(3 − 0)) ∫₀³ t² dt.",
      "∫₀³ t² dt = 27/3 = 9, donc μ = 9/3 = 3."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t8-e4",
     "titre": "Intégrale de exp",
     "enonce": "Calculer ∫₀¹ eˣ dx.",
     "champs": [
      {
       "type": "nombre",
       "label": "intégrale",
       "valeur": 1.718281828459045,
       "tol": 0.006,
       "affiche": "1,718…"
      }
     ],
     "correction": [
      "[eˣ]₀¹ = e − 1 = 1,718…"
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t8-e5",
     "titre": "Aire entre deux courbes",
     "enonce": "Aire du domaine entre y = x et y = x² pour x ∈ [0 ; 1] ?",
     "champs": [
      {
       "type": "nombre",
       "label": "aire",
       "valeur": 0.16666666666666666,
       "unite": "u.a.",
       "tol": 0.006,
       "affiche": "0,166…"
      }
     ],
     "correction": [
      "Sur [0 ; 1], x ≥ x² : aire = ∫₀¹ (x − x²) dx.",
      "[x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t8-e6",
     "titre": "Intégration par parties",
     "enonce": "Calculer ∫₀¹ x eˣ dx.",
     "champs": [
      {
       "type": "nombre",
       "label": "intégrale",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "u = x, v' = eˣ : u' = 1, v = eˣ.",
      "∫ = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1."
     ],
     "indice": "∫ u v' = [uv] − ∫ u' v.",
     "seance": 2
    },
    {
     "id": "t8-e7",
     "titre": "Intégrale de 1/x",
     "enonce": "Calculer ∫₁ᵉ (1/x) dx.",
     "champs": [
      {
       "type": "nombre",
       "label": "intégrale",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "Une primitive de 1/x sur ]0 ; +∞[ est ln x.",
      "ln e − ln 1 = 1."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t8-e8",
     "titre": "Démarrage en douceur",
     "enonce": "v(t) = 3(1 − e^{−t}). Distance parcourue entre 0 et 2 s ?",
     "champs": [
      {
       "type": "nombre",
       "label": "distance",
       "valeur": 3.4060058497098384,
       "unite": "m",
       "tol": 0.006,
       "affiche": "3,406…"
      }
     ],
     "correction": [
      "Primitive : 3(t + e^{−t}).",
      "3(2 + e^{−2}) − 3(0 + 1) = 3(1 + e^{−2}) = 3,406… m."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t8-e9",
     "titre": "Reconnaître u'u",
     "enonce": "Calculer ∫₀² ln(x + 1)/(x + 1) dx (bac 2026).",
     "champs": [
      {
       "type": "nombre",
       "label": "intégrale",
       "valeur": 0.603474480406291,
       "tol": 0.006,
       "affiche": "0,603…"
      }
     ],
     "correction": [
      "u(x) = ln(x + 1), u'(x) = 1/(x + 1) : l'intégrande est u' u, de primitive u²/2.",
      "[(ln(x + 1))²/2]₀² = (ln 3)²/2 = 0,603…"
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "f continue et positive : ∫ₐᵇ f est l'aire sous la courbe (en u.a.).",
    "∫ₐᵇ f(x) dx = F(b) − F(a) avec F une primitive de f.",
    "Chasles : ∫ₐᵇ + ∫ᵇᶜ = ∫ₐᶜ. Linéarité. Si f ≤ g sur [a ; b], ∫ f ≤ ∫ g.",
    "Aire entre deux courbes (f ≥ g) : ∫ₐᵇ (f − g).",
    "Intégration par parties : ∫ₐᵇ u v' = [uv]ₐᵇ − ∫ₐᵇ u' v.",
    "Valeur moyenne : (1/(b − a)) ∫ₐᵇ f. Distance = ∫ de la vitesse."
   ],
   "code": [
    "rectangles(f, a, b, n)",
    "trapezes(f, a, b, n)",
    "valeur_moyenne(f, a, b, n)"
   ],
   "reussite": "Calculer une intégrale avec une primitive ou par parties, interpréter une aire ou une valeur moyenne.",
   "fichier": "terminale8.py",
   "nom": "T8",
   "squelette": "\"\"\"Module T8 : distance parcourue, intégrales approchées.\n\nVérifie avec :  python -m robot_maths verifier T8\n\"\"\"\nimport math\n\n\ndef rectangles(f, a, b, n):\n    \"\"\"Somme des n rectangles à gauche : h * (f(a) + f(a + h) + ... + f(a + (n-1)h)), h = (b - a)/n.\"\"\"\n    raise NotImplementedError\n\n\ndef trapezes(f, a, b, n):\n    \"\"\"Méthode des trapèzes avec n trapèzes.\"\"\"\n    raise NotImplementedError\n\n\ndef valeur_moyenne(f, a, b, n):\n    \"\"\"Valeur moyenne de f sur [a ; b], avec trapezes.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    v = lambda t: 2 * t + 1\n    # Distance entre 0 et 3 s : comparer rectangles et trapezes à 12 pour n = 10, 100, 1000.\n    pass\n"
  },
  {
   "n": 8,
   "court": "Drone",
   "titre": "Géométrie dans l'espace, le drone",
   "robot": "Trajectoire du drone",
   "chapitres": "Vecteurs de l'espace, droites et plans, représentations paramétriques, produit scalaire, plan par un vecteur normal, projeté orthogonal",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t9-e1",
     "titre": "Vecteur et distance",
     "enonce": "Le drone part de A(1 ; 2 ; 0) et va en B(3 ; −1 ; 4). Coordonnées de AB et distance AB ?",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "y",
       "valeur": -3,
       "tol": 1e-09,
       "affiche": "−3"
      },
      {
       "type": "nombre",
       "label": "z",
       "valeur": 4,
       "tol": 1e-09,
       "affiche": "4"
      },
      {
       "type": "nombre",
       "label": "AB",
       "valeur": 5.385164807134504,
       "tol": 0.006,
       "affiche": "5,385…"
      }
     ],
     "correction": [
      "AB(3 − 1 ; −1 − 2 ; 4 − 0) = (2 ; −3 ; 4).",
      "AB = √(4 + 9 + 16) = √29 = 5,385…"
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t9-e2",
     "titre": "Orthogonalité",
     "enonce": "u(1 ; 2 ; −1) et v(3 ; 0 ; 3). Calculer u · v.",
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
       "label": "u et v sont",
       "options": [
        "orthogonaux",
        "colinéaires",
        "ni l'un ni l'autre"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "u · v = 1 × 3 + 2 × 0 + (−1) × 3 = 0.",
      "Produit scalaire nul : orthogonaux."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t9-e3",
     "titre": "Équation d'un plan",
     "enonce": "Le plan passe par A(1 ; 0 ; 2) et a pour vecteur normal n(2 ; −1 ; 3). Son équation est 2x − y + 3z + d = 0 : trouver d.",
     "champs": [
      {
       "type": "nombre",
       "label": "d",
       "valeur": -8,
       "tol": 1e-09,
       "affiche": "−8"
      }
     ],
     "correction": [
      "A est dans le plan : 2 × 1 − 0 + 3 × 2 + d = 0.",
      "8 + d = 0, d = −8."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t9-e4",
     "titre": "Représentation paramétrique",
     "enonce": "La droite passe par A(1 ; 2 ; 3) et a pour vecteur directeur u(2 ; 0 ; −1). Point de paramètre t = 2 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 5,
       "tol": 1e-09,
       "affiche": "5"
      },
      {
       "type": "nombre",
       "label": "y",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "z",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      }
     ],
     "correction": [
      "x = 1 + 2t, y = 2, z = 3 − t.",
      "t = 2 : (5 ; 2 ; 1)."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t9-e5",
     "titre": "Intersection droite et plan",
     "enonce": "Droite : x = 1 + t, y = 2t, z = 3 − t. Plan : x + y + z − 6 = 0. Point d'intersection ?",
     "champs": [
      {
       "type": "nombre",
       "label": "x",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "y",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      },
      {
       "type": "nombre",
       "label": "z",
       "valeur": 2,
       "tol": 1e-09,
       "affiche": "2"
      }
     ],
     "correction": [
      "On remplace : (1 + t) + 2t + (3 − t) − 6 = 0 ⇔ 2t − 2 = 0 ⇔ t = 1.",
      "Point (2 ; 2 ; 2)."
     ],
     "indice": "Remplace x, y, z dans l'équation du plan et résous en t.",
     "seance": 2
    },
    {
     "id": "t9-e6",
     "titre": "Projeté orthogonal",
     "enonce": "M(3 ; 3 ; 3) et le plan x + y + z − 3 = 0. Trouver le projeté H de M sur le plan, puis MH.",
     "champs": [
      {
       "type": "nombre",
       "label": "x de H",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "y de H",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "z de H",
       "valeur": 1,
       "tol": 1e-09,
       "affiche": "1"
      },
      {
       "type": "nombre",
       "label": "MH",
       "valeur": 3.4641016151377544,
       "tol": 0.006,
       "affiche": "3,464…"
      }
     ],
     "correction": [
      "H = M + k n avec n(1 ; 1 ; 1) : H(3 + k ; 3 + k ; 3 + k).",
      "H dans le plan : 9 + 3k − 3 = 0, k = −2, H(1 ; 1 ; 1).",
      "MH = √(4 + 4 + 4) = 2√3 = 3,464…"
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t9-e7",
     "titre": "Angle par le produit scalaire",
     "enonce": "C(1,5 ; −3 ; −1), CA(1,5 ; 3 ; 3), CB(0,5 ; 4 ; −2) (bac 2026). Calculer l'angle ACB en degrés.",
     "champs": [
      {
       "type": "nombre",
       "label": "angle",
       "valeur": 70.52877936550931,
       "tol": 0.05,
       "unite": "°",
       "affiche": "70,528…"
      }
     ],
     "correction": [
      "CA · CB = 0,75 + 12 − 6 = 6,75.",
      "‖CA‖ = ‖CB‖ = √20,25 = 4,5.",
      "cos = 6,75/20,25 = 1/3, angle = 70,528…°."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t9-e8",
     "titre": "Colinéarité",
     "enonce": "u(2 ; 4 ; −6) et v(−1 ; −2 ; 3) sont-ils colinéaires ?",
     "champs": [
      {
       "type": "choix",
       "label": "réponse",
       "options": [
        "oui, u = −2v",
        "non"
       ],
       "bon": 0
      }
     ],
     "correction": [
      "−2v = (2 ; 4 ; −6) = u : colinéaires."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "AB(x_{B} − x_{A} ; y_{B} − y_{A} ; z_{B} − z_{A}) ; ‖u‖ = √(x² + y² + z²).",
    "u · v = xx' + yy' + zz' = ‖u‖ ‖v‖ cos θ ; orthogonaux ⇔ u · v = 0.",
    "Droite par A de vecteur directeur u : x = x_{A} + at, y = y_{A} + bt, z = z_{A} + ct.",
    "Plan de vecteur normal n(a ; b ; c) : ax + by + cz + d = 0.",
    "Intersection droite-plan : remplacer x, y, z en fonction de t dans l'équation du plan.",
    "Projeté de M sur un plan : H = M + k n, k trouvé en écrivant H dans le plan. Distance MH."
   ],
   "code": [
    "vecteur, produit_scalaire, norme en 3D",
    "intersection(A, u, plan) avec plan = (a, b, c, d)",
    "distance_point_plan(M, plan)"
   ],
   "reussite": "Écrire une représentation paramétrique et une équation de plan, trouver une intersection ou un projeté.",
   "fichier": "terminale9.py",
   "nom": "T9",
   "squelette": "\"\"\"Module T9 : la trajectoire du drone, dans l'espace.\n\nVérifie avec :  python -m robot_maths verifier T9\n\"\"\"\nimport math\n\n\ndef vecteur(A, B):\n    \"\"\"Coordonnées (x, y, z) du vecteur AB.\"\"\"\n    raise NotImplementedError\n\n\ndef produit_scalaire(u, v):\n    \"\"\"xx' + yy' + zz'.\"\"\"\n    raise NotImplementedError\n\n\ndef norme(u):\n    \"\"\"Racine de x² + y² + z².\"\"\"\n    raise NotImplementedError\n\n\ndef intersection(A, u, plan):\n    \"\"\"Point d'intersection de la droite (A, u) avec le plan ax + by + cz + d = 0, plan = (a, b, c, d).\n    Renvoie None si la droite est parallèle au plan.\"\"\"\n    raise NotImplementedError\n\n\ndef distance_point_plan(M, plan):\n    \"\"\"Distance de M au plan : |ax + by + cz + d| / norme du vecteur normal.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Le drone part de A(1, 2, 3) dans la direction (1, 1, -1) : où touche-t-il le sol z = 0 ?\n    pass\n"
  },
  {
   "n": 9,
   "court": "Codes",
   "titre": "Dénombrement et loi binomiale, codes et capteurs",
   "robot": "Codes et fiabilité des capteurs",
   "chapitres": "k-uplets, arrangements, permutations, combinaisons, triangle de Pascal, épreuves de Bernoulli, loi binomiale",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t10-e1",
     "titre": "Code avec répétition",
     "enonce": "Le robot se déverrouille avec un code de 4 chiffres (0 à 9), répétitions permises. Combien de codes ?",
     "champs": [
      {
       "type": "nombre",
       "label": "codes",
       "valeur": 10000,
       "tol": 1e-09,
       "affiche": "10000"
      }
     ],
     "correction": [
      "4-uplets d'un ensemble à 10 éléments : 10⁴ = 10 000."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t10-e2",
     "titre": "Ordre et symboles distincts",
     "enonce": "Digicode à 8 touches : code de 3 symboles différents, dans l'ordre (bac 2026). Combien de codes ?",
     "champs": [
      {
       "type": "nombre",
       "label": "codes",
       "valeur": 336,
       "tol": 1e-09,
       "affiche": "336"
      }
     ],
     "correction": [
      "Arrangements : 8 × 7 × 6 = 336.",
      "Ou 8!/(8 − 3)! = 336."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t10-e3",
     "titre": "Sans ordre",
     "enonce": "Code de 4 symboles différents parmi 8, dans n'importe quel ordre. Combien de codes ?",
     "champs": [
      {
       "type": "nombre",
       "label": "codes",
       "valeur": 70,
       "tol": 1e-09,
       "affiche": "70"
      }
     ],
     "correction": [
      "Combinaisons : C(8, 4) = 8!/(4! 4!) = 70."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t10-e4",
     "titre": "Dix détections",
     "enonce": "Un capteur détecte un obstacle avec la probabilité 0,9, indépendamment à chaque passage. Sur 10 passages, X compte les détections. Calculer P(X = 10) et E(X).",
     "champs": [
      {
       "type": "nombre",
       "label": "P(X = 10)",
       "valeur": 0.3486784401000001,
       "tol": 0.0001,
       "affiche": "0,348…"
      },
      {
       "type": "nombre",
       "label": "E(X)",
       "valeur": 9,
       "tol": 1e-09,
       "affiche": "9"
      }
     ],
     "correction": [
      "X suit la loi binomiale B(10 ; 0,9).",
      "P(X = 10) = 0,9^{10} = 0,3486…",
      "E(X) = np = 9."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t10-e5",
     "titre": "Au moins une panne",
     "enonce": "Chaque jour, le robot tombe en panne avec la probabilité 0,2. Sur 5 jours indépendants, probabilité d'au moins une panne ?",
     "champs": [
      {
       "type": "nombre",
       "label": "probabilité",
       "valeur": 0.6723199999999999,
       "tol": 0.0001,
       "affiche": "0,672…"
      }
     ],
     "correction": [
      "P(X ≥ 1) = 1 − P(X = 0) = 1 − 0,8⁵.",
      "= 0,6723…"
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t10-e6",
     "titre": "Exactement deux",
     "enonce": "X suit B(5 ; 0,2). Calculer P(X = 2).",
     "champs": [
      {
       "type": "nombre",
       "label": "P(X = 2)",
       "valeur": 0.2048000000000001,
       "tol": 0.0001,
       "affiche": "0,204…"
      }
     ],
     "correction": [
      "P(X = k) = C(n, k) pᵏ (1 − p)^{n−k}.",
      "C(5, 2) × 0,2² × 0,8³ = 10 × 0,04 × 0,512 = 0,2048."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t10-e7",
     "titre": "Parties d'un ensemble",
     "enonce": "Le robot a 6 capteurs. Combien de sous-ensembles de capteurs peut-on allumer (y compris aucun) ?",
     "champs": [
      {
       "type": "nombre",
       "label": "sous-ensembles",
       "valeur": 64,
       "tol": 1e-09,
       "affiche": "64"
      }
     ],
     "correction": [
      "Chaque capteur est allumé ou éteint : 2⁶ = 64."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t10-e8",
     "titre": "Combien de passages ?",
     "enonce": "Probabilité de détection 0,05 par passage. Combien de passages au minimum pour que la probabilité d'au moins une détection soit ≥ 0,99 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "n",
       "valeur": 90,
       "tol": 1e-09,
       "affiche": "90"
      }
     ],
     "correction": [
      "1 − 0,95ⁿ ≥ 0,99 ⇔ 0,95ⁿ ≤ 0,01 ⇔ n ≥ ln 0,01 / ln 0,95.",
      "ln 0,01 / ln 0,95 = 89,781…, donc n = 90."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t10-e9",
     "titre": "Variance binomiale",
     "enonce": "X suit B(10 ; 0,9). Calculer V(X).",
     "champs": [
      {
       "type": "nombre",
       "label": "V(X)",
       "valeur": 0.9,
       "tol": 1e-09,
       "affiche": "0,9"
      }
     ],
     "correction": [
      "V(X) = np(1 − p) = 10 × 0,9 × 0,1 = 0,9."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "k-uplets d'un ensemble à n éléments : nᵏ. Parties : 2ⁿ.",
    "Arrangements (ordre, sans répétition) : n!/(n − k)!. Permutations : n!.",
    "Combinaisons (sans ordre) : C(n, k) = n!/(k!(n − k)!). Pascal : C(n, k) + C(n, k + 1) = C(n + 1, k + 1).",
    "Loi binomiale B(n ; p) : P(X = k) = C(n, k) pᵏ (1 − p)^{n−k}.",
    "E(X) = np ; V(X) = np(1 − p).",
    "« Au moins un » : 1 − P(X = 0) = 1 − (1 − p)ⁿ."
   ],
   "code": [
    "factorielle(n), combinaisons(n, k)",
    "proba_binomiale(n, p, k)",
    "plus_petit_n(p, seuil)"
   ],
   "reussite": "Choisir le bon modèle de dénombrement, reconnaître et utiliser une loi binomiale.",
   "fichier": "terminale10.py",
   "nom": "T10",
   "squelette": "\"\"\"Module T10 : codes et capteurs, dénombrement et loi binomiale.\n\nVérifie avec :  python -m robot_maths verifier T10\n\"\"\"\n\n\ndef factorielle(n):\n    \"\"\"n! avec une boucle.\"\"\"\n    raise NotImplementedError\n\n\ndef combinaisons(n, k):\n    \"\"\"C(n, k) = n! / (k! (n - k)!).\"\"\"\n    raise NotImplementedError\n\n\ndef proba_binomiale(n, p, k):\n    \"\"\"P(X = k) pour X de loi B(n ; p).\"\"\"\n    raise NotImplementedError\n\n\ndef plus_petit_n(p, seuil):\n    \"\"\"Plus petit n tel que 1 - (1 - p)**n >= seuil.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Afficher la loi de B(10 ; 0,9) : P(X = k) pour k de 0 à 10. La somme doit valoir 1.\n    pass\n"
  },
  {
   "n": 10,
   "court": "Flotte",
   "titre": "Sommes de variables aléatoires, concentration",
   "robot": "Une flotte de robots",
   "chapitres": "Somme de variables aléatoires, linéarité, variance d'une somme indépendante, Bienaymé-Tchebychev, inégalité de concentration, loi des grands nombres",
   "duree": "1 jour",
   "exercices": [
    {
     "id": "t11-e1",
     "titre": "Somme de deux durées",
     "enonce": "Le trajet aller dure X (E(X) = 3 min, V(X) = 1), le retour Y (E(Y) = 5, V(Y) = 4), indépendants. Espérance et variance de X + Y ?",
     "champs": [
      {
       "type": "nombre",
       "label": "E(X + Y)",
       "valeur": 8,
       "tol": 1e-09,
       "affiche": "8"
      },
      {
       "type": "nombre",
       "label": "V(X + Y)",
       "valeur": 5,
       "tol": 1e-09,
       "affiche": "5"
      }
     ],
     "correction": [
      "E(X + Y) = E(X) + E(Y) = 8, toujours.",
      "Indépendantes : V(X + Y) = V(X) + V(Y) = 5."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t11-e2",
     "titre": "Remise de 40 %",
     "enonce": "E(X) = 96, V(X) = 3114, E(Y) = 104, V(Y) = 1686, X et Y indépendantes, Z = 0,6(X + Y) (bac 2026). Calculer E(Z) et V(Z).",
     "champs": [
      {
       "type": "nombre",
       "label": "E(Z)",
       "valeur": 120.0,
       "tol": 0.1,
       "affiche": "120"
      },
      {
       "type": "nombre",
       "label": "V(Z)",
       "valeur": 1728.0,
       "tol": 0.1,
       "affiche": "1728"
      }
     ],
     "correction": [
      "E(Z) = 0,6 × (96 + 104) = 120.",
      "V(aW) = a² V(W) : V(Z) = 0,36 × (3114 + 1686) = 0,36 × 4800 = 1728."
     ],
     "indice": "La variance est multipliée par a², pas par a.",
     "seance": 1
    },
    {
     "id": "t11-e3",
     "titre": "Bienaymé-Tchebychev",
     "enonce": "E(X) = 50 et V(X) = 25. Majorer P(|X − 50| ≥ 10).",
     "champs": [
      {
       "type": "nombre",
       "label": "majorant",
       "valeur": 0.25,
       "tol": 0.006,
       "affiche": "0,25"
      }
     ],
     "correction": [
      "P(|X − E(X)| ≥ δ) ≤ V(X)/δ².",
      "25/10² = 0,25."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t11-e4",
     "titre": "Moyenne de 100 trajets",
     "enonce": "Les durées X₁, …, X₁₀₀ sont indépendantes, de variance 4. Mₙ est leur moyenne. Calculer V(M₁₀₀).",
     "champs": [
      {
       "type": "nombre",
       "label": "V(M₁₀₀)",
       "valeur": 0.04,
       "tol": 1e-09,
       "affiche": "0,04"
      }
     ],
     "correction": [
      "V(Mₙ) = V(X)/n.",
      "4/100 = 0,04."
     ],
     "indice": "",
     "seance": 1
    },
    {
     "id": "t11-e5",
     "titre": "Taille d'échantillon",
     "enonce": "V(X) = 2. Plus petit n tel que l'inégalité de concentration donne P(|Mₙ − μ| ≥ 0,5) ≤ 0,05 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "n",
       "valeur": 160,
       "tol": 1e-09,
       "affiche": "160"
      }
     ],
     "correction": [
      "Inégalité de concentration : P(|Mₙ − μ| ≥ δ) ≤ V(X)/(nδ²).",
      "2/(0,25n) ≤ 0,05 ⇔ 8/n ≤ 0,05 ⇔ n ≥ 160."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t11-e6",
     "titre": "Le bac 2026",
     "enonce": "E(Mₙ) = 120 et V(Mₙ) = 1728/n. Plus petit n pour que Bienaymé-Tchebychev assure P(114 \u003c Mₙ \u003c 126) ≥ 0,85 ?",
     "champs": [
      {
       "type": "nombre",
       "label": "n",
       "valeur": 320,
       "tol": 1e-09,
       "affiche": "320"
      }
     ],
     "correction": [
      "114 \u003c Mₙ \u003c 126 ⇔ |Mₙ − 120| \u003c 6.",
      "P(|Mₙ − 120| \u003c 6) ≥ 1 − (1728/n)/36 = 1 − 48/n.",
      "1 − 48/n ≥ 0,85 ⇔ 48/n ≤ 0,15 ⇔ n ≥ 320."
     ],
     "indice": "Passe à l'événement contraire : |Mₙ − 120| ≥ 6.",
     "seance": 2
    },
    {
     "id": "t11-e7",
     "titre": "Somme de Bernoulli",
     "enonce": "S = X₁ + … + X₂₀, les Xᵢ indépendantes de loi de Bernoulli de paramètre 0,3. E(S) et V(S) ?",
     "champs": [
      {
       "type": "nombre",
       "label": "E(S)",
       "valeur": 6,
       "tol": 1e-09,
       "affiche": "6"
      },
      {
       "type": "nombre",
       "label": "V(S)",
       "valeur": 4.199999999999999,
       "tol": 1e-09,
       "affiche": "4,2"
      }
     ],
     "correction": [
      "E(S) = 20 × 0,3 = 6.",
      "V(S) = 20 × 0,3 × 0,7 = 4,2 : S suit B(20 ; 0,3)."
     ],
     "indice": "",
     "seance": 2
    },
    {
     "id": "t11-e8",
     "titre": "Transformation affine",
     "enonce": "E(X) = 4 et V(X) = 2. Calculer E(3X − 2) et V(3X − 2).",
     "champs": [
      {
       "type": "nombre",
       "label": "E",
       "valeur": 10,
       "tol": 1e-09,
       "affiche": "10"
      },
      {
       "type": "nombre",
       "label": "V",
       "valeur": 18,
       "tol": 1e-09,
       "affiche": "18"
      }
     ],
     "correction": [
      "E(aX + b) = aE(X) + b = 12 − 2 = 10.",
      "V(aX + b) = a² V(X) = 9 × 2 = 18 : b ne change pas la variance."
     ],
     "indice": "",
     "seance": 2
    }
   ],
   "fiche": [
    "E(X + Y) = E(X) + E(Y) ; E(aX + b) = aE(X) + b.",
    "X, Y indépendantes : V(X + Y) = V(X) + V(Y). V(aX + b) = a² V(X).",
    "Bienaymé-Tchebychev : P(|X − E(X)| ≥ δ) ≤ V(X)/δ².",
    "Moyenne Mₙ de n copies indépendantes de X : E(Mₙ) = E(X), V(Mₙ) = V(X)/n.",
    "Concentration : P(|Mₙ − E(X)| ≥ δ) ≤ V(X)/(nδ²).",
    "Loi des grands nombres : Mₙ se rapproche de E(X) quand n grandit."
   ],
   "code": [
    "esperance(valeurs, probas), variance(valeurs, probas)",
    "borne_bt(variance, delta)",
    "n_minimal(variance, delta, risque)"
   ],
   "reussite": "Calculer espérance et variance d'une somme, appliquer Bienaymé-Tchebychev pour trouver n.",
   "fichier": "terminale11.py",
   "nom": "T11",
   "squelette": "\"\"\"Module T11 : une flotte de robots, sommes et concentration.\n\nVérifie avec :  python -m robot_maths verifier T11\n\"\"\"\n\n\ndef esperance(valeurs, probas):\n    \"\"\"Somme des x_i p_i.\"\"\"\n    raise NotImplementedError\n\n\ndef variance(valeurs, probas):\n    \"\"\"E(X²) - E(X)².\"\"\"\n    raise NotImplementedError\n\n\ndef borne_bt(variance, delta):\n    \"\"\"Majorant de Bienaymé-Tchebychev : variance / delta².\"\"\"\n    raise NotImplementedError\n\n\ndef n_minimal(variance, delta, risque):\n    \"\"\"Plus petit n tel que variance / (n delta²) \u003c= risque.\n    Attention aux arrondis de l'ordinateur : compare avec une petite marge, \u003c= risque + 1e-12.\"\"\"\n    raise NotImplementedError\n\n\nif __name__ == \"__main__\":\n    # Simuler 1000 moyennes de n trajets (random) et compter celles qui s'écartent de plus de delta.\n    pass\n"
  }
 ],
 "suivi": [
  [
   "t1",
   "Jour 1 : T1 validé"
  ],
  [
   "t2",
   "Jour 2 : T2 validé"
  ],
  [
   "t3",
   "Jour 3 : T3 validé"
  ],
  [
   "t4",
   "Jour 4 : T4 validé"
  ],
  [
   "mc1",
   "Jour 5 : mini-contrôle 1 (T1 à T4) et exercices à refaire"
  ],
  [
   "t5",
   "Jour 6 : T5 validé"
  ],
  [
   "t6",
   "Jour 7 : T6 validé"
  ],
  [
   "t7",
   "Jour 8 : T7 validé"
  ],
  [
   "t8",
   "Jour 9 : T8 validé"
  ],
  [
   "mc2",
   "Jour 10 : mini-contrôle 2 (T5 à T8) et exercices à refaire"
  ],
  [
   "t9",
   "Jour 11 : T9 validé"
  ],
  [
   "t10",
   "Jour 12 : T10 validé"
  ],
  [
   "t11",
   "Jour 13 : T11 validé"
  ],
  [
   "bac2026",
   "Jour 14 : sujet du bac 2026 fait en 4 h, puis corrigé"
  ]
 ],
 "calendrier": [
  [
   "1",
   "T1 : récurrence et suites",
   "Rédiger une récurrence, limite d'une suite arithmético-géométrique"
  ],
  [
   "2",
   "T2 : limites de fonctions",
   "Lever une forme indéterminée, asymptotes"
  ],
  [
   "3",
   "T3 : continuité, valeurs intermédiaires",
   "Corollaire du TVI, dichotomie"
  ],
  [
   "4",
   "T4 : dérivation et convexité",
   "Dériver une composée, point d'inflexion"
  ],
  [
   "5",
   "Mini-contrôle 1 (T1 à T4), 45 min, puis exercices à refaire",
   "Repérer les erreurs, compléter le cahier"
  ],
  [
   "6",
   "T5 : logarithme népérien",
   "Équations et inéquations avec ln"
  ],
  [
   "7",
   "T6 : fonctions trigonométriques",
   "Dériver cos et sin, résoudre cos x = a"
  ],
  [
   "8",
   "T7 : primitives, équations différentielles",
   "Résoudre y' = ay + b avec une condition initiale"
  ],
  [
   "9",
   "T8 : calcul intégral",
   "Intégrale par une primitive ou par parties"
  ],
  [
   "10",
   "Mini-contrôle 2 (T5 à T8), 45 min, puis exercices à refaire",
   "Repérer les erreurs, compléter le cahier"
  ],
  [
   "11",
   "T9 : géométrie dans l'espace",
   "Représentation paramétrique, plan, intersection"
  ],
  [
   "12",
   "T10 : dénombrement, loi binomiale",
   "Choisir le modèle de dénombrement, P(X = k)"
  ],
  [
   "13",
   "T11 : sommes de variables aléatoires",
   "Bienaymé-Tchebychev, trouver n"
  ],
  [
   "14",
   "Sujet du bac 2026 en 4 h, puis correction",
   "Conditions réelles, puis relecture du cahier d'erreurs"
  ]
 ],
 "regles": [
  "Le calcul à la main vient avant le code.",
  "Un exercice raté est refait trois jours plus tard.",
  "Chaque chapitre donne une page de formules et quelques lignes dans un cahier d'erreurs.",
  "Un module par jour : s'il n'est pas fini le soir, on passe quand même au suivant. Ses exercices ratés reviennent au mini-contrôle."
 ],
 "verif": "\"\"\"Vérifie les fonctions du robot écrites par l'élève.\n\nLe vérificateur compare aux résultats du calcul à la main ; il ne contient aucune solution.\n\"\"\"\n\nimport importlib.util\nimport math\nimport sys\nfrom pathlib import Path\n\n\nclass Test:\n    def __init__(self, fonction, appel, attendu, tol=1e-6, comparer=None):\n        self.fonction, self.appel, self.attendu, self.tol = fonction, appel, attendu, tol\n        self.comparer = comparer\n\n\ndef _proche(a, b, tol):\n    if isinstance(b, bool) or isinstance(a, bool):\n        return a is b or a == b\n    if isinstance(b, (list, tuple)):\n        return isinstance(a, (list, tuple)) and len(a) == len(b) and all(_proche(x, y, tol) for x, y in zip(a, b))\n    try:\n        return abs(float(a) - float(b)) \u003c= tol\n    except (TypeError, ValueError):\n        return False\n\n\n# Clé : numéro interne du module (T1 = 0, …, T11 = 10).\nTESTS = {\n    0: [Test(\"terme\", \"(0)\", 20), Test(\"terme\", \"(1)\", 34), Test(\"terme\", \"(2)\", 45.2),\n         Test(\"terme\", \"(10)\", 90 - 70 * 0.8 ** 10), Test(\"formule\", \"(10)\", 90 - 70 * 0.8 ** 10),\n         Test(\"seuil\", \"(85)\", 12), Test(\"seuil\", \"(20)\", 0), Test(\"seuil\", \"(89)\", 20)],\n    1: [Test(\"vitesse\", \"(0)\", 0), Test(\"vitesse\", \"(2)\", 2), Test(\"vitesse\", \"(99)\", 2.97),\n         Test(\"premier_t\", \"(0.07)\", 42), Test(\"premier_t\", \"(0.007)\", 428)],\n    2: [Test(\"dichotomie\", \"(lambda x: x**3 + x - 3, 1, 2, 0.001)\", 1.2134116627622296,\n              comparer=lambda r, a: len(r) == 2 and r[0] \u003c= a \u003c= r[1] and r[1] - r[0] \u003c= 0.001),\n         Test(\"dichotomie\", \"(lambda x: x*x - 2, 1, 2, 1e-6)\", math.sqrt(2),\n              comparer=lambda r, a: len(r) == 2 and r[0] \u003c= a \u003c= r[1] and r[1] - r[0] \u003c= 1e-6),\n         Test(\"nombre_etapes\", \"(1, 2, 0.001)\", 10), Test(\"nombre_etapes\", \"(0, 1, 0.5)\", 1)],\n    3: [Test(\"derivee_num\", \"(lambda x: x**3, 2, 1e-5)\", 12, tol=1e-6),\n         Test(\"derivee_num\", \"(math.exp, 0, 1e-5)\", 1, tol=1e-6),\n         Test(\"derivee_seconde_num\", \"(lambda x: x**3, 1, 1e-3)\", 6, tol=1e-4),\n         Test(\"inflexion\", \"(lambda t: -t**3 + 6*t**2, 0, 5, 0.01)\", 2, tol=0.011),\n         Test(\"inflexion\", \"(lambda x: x * math.exp(-x), 0, 5, 0.01)\", 2, tol=0.011)],\n    4: [Test(\"rang_seuil_boucle\", \"(0.98, 0.2)\", 80), Test(\"rang_seuil_ln\", \"(0.98, 0.2)\", 80),\n         Test(\"rang_seuil_boucle\", \"(0.5, 0.01)\", 7), Test(\"rang_seuil_ln\", \"(0.5, 0.01)\", 7),\n         Test(\"rang_seuil_ln\", \"(0.95, 0.01)\", 90), Test(\"demi_vie\", \"(0.05)\", math.log(2) / 0.05)],\n    5: [Test(\"angle_bras\", \"(0)\", math.pi / 4), Test(\"angle_bras\", \"(math.pi / 2)\", -math.pi / 4),\n         Test(\"vitesse_angulaire\", \"(math.pi / 4)\", -math.pi / 2), Test(\"vitesse_angulaire\", \"(0)\", 0),\n         Test(\"instant_max\", \"(0.001)\", math.pi / 4, tol=0.001)],\n    6: [Test(\"theta_exacte\", \"(0)\", 80), Test(\"theta_exacte\", \"(10)\", 20 + 60 * math.exp(-1)),\n         Test(\"euler\", \"(lambda t, y: y, 1, 1, 0.0001)\", math.e, tol=0.001),\n         Test(\"euler\", \"(lambda t, y: -0.1 * (y - 20), 80, 10, 0.001)\", 20 + 60 * math.exp(-1), tol=0.01),\n         Test(\"euler\", \"(lambda t, y: 2 * t, 0, 3, 0.001)\", 9, tol=0.01),\n         Test(\"instant_seuil\", \"(30, 0.01)\", 10 * math.log(6), tol=0.011)],\n    7: [Test(\"rectangles\", \"(lambda t: 2*t + 1, 0, 3, 100000)\", 12, tol=1e-3),\n         Test(\"rectangles\", \"(lambda x: 1, 0, 3, 7)\", 3, tol=1e-9),\n         Test(\"trapezes\", \"(lambda x: x**2, 0, 3, 1000)\", 9, tol=1e-4),\n         Test(\"trapezes\", \"(math.exp, 0, 1, 1000)\", math.e - 1, tol=1e-5),\n         Test(\"valeur_moyenne\", \"(lambda t: t*t, 0, 3, 10000)\", 3, tol=1e-4)],\n    8: [Test(\"vecteur\", \"((1, 2, 0), (3, -1, 4))\", [2, -3, 4]),\n         Test(\"produit_scalaire\", \"((1, 2, -1), (3, 0, 3))\", 0), Test(\"norme\", \"((2, -3, 4))\", math.sqrt(29)),\n         Test(\"intersection\", \"((1, 0, 3), (1, 2, -1), (1, 1, 1, -6))\", [2, 2, 2]),\n         Test(\"intersection\", \"((0, 0, 1), (1, 0, 0), (0, 0, 1, 0))\", None, comparer=lambda r, a: r is None),\n         Test(\"distance_point_plan\", \"((3, 3, 3), (1, 1, 1, -3))\", 2 * math.sqrt(3))],\n    9: [Test(\"factorielle\", \"(0)\", 1), Test(\"factorielle\", \"(5)\", 120),\n         Test(\"combinaisons\", \"(8, 4)\", 70), Test(\"combinaisons\", \"(10, 0)\", 1),\n         Test(\"proba_binomiale\", \"(5, 0.2, 2)\", 0.2048), Test(\"proba_binomiale\", \"(10, 0.9, 10)\", 0.9 ** 10),\n         Test(\"plus_petit_n\", \"(0.05, 0.99)\", 90)],\n    10: [Test(\"esperance\", \"([0, 70, 100, 170], [0.19, 0.06, 0.51, 0.24])\", 96),\n         Test(\"variance\", \"([0, 70, 100, 170], [0.19, 0.06, 0.51, 0.24])\", 3114, tol=1e-6),\n         Test(\"borne_bt\", \"(25, 10)\", 0.25), Test(\"n_minimal\", \"(2, 0.5, 0.05)\", 160),\n         Test(\"n_minimal\", \"(1728, 6, 0.15)\", 320)],\n}\n\n\ndef _appeler(mod, t):\n    \"\"\"Renvoie le résultat de l'appel décrit par le test, évalué dans l'espace du fichier de l'élève.\"\"\"\n    espace = dict(vars(mod))\n    espace[\"math\"] = math\n    return eval(t.fonction + t.appel, espace)  # noqa: S307 - expressions écrites ici, pas par l'élève\n\n\ndef _charger(chemin):\n    spec = importlib.util.spec_from_file_location(\"eleve_\" + Path(chemin).stem, chemin)\n    mod = importlib.util.module_from_spec(spec)\n    sys.path.insert(0, str(Path(chemin).resolve().parent))\n    try:\n        spec.loader.exec_module(mod)\n    finally:\n        sys.path.pop(0)\n    return mod\n\n\ndef verifier(module, chemin, sortie=print):\n    \"\"\"Lance les tests du module (numéro interne) sur le fichier. Renvoie (réussis, total).\"\"\"\n    try:\n        mod = _charger(chemin)\n    except FileNotFoundError:\n        sortie(f\"Fichier introuvable : {chemin}. Crée-le avec : python -m robot_maths nouveau T{module + 1}\")\n        return 0, 0\n    except Exception as err:  # le fichier de l'élève peut contenir n'importe quelle erreur\n        sortie(f\"Le fichier ne se lance pas : {type(err).__name__} : {err}\")\n        return 0, 0\n    if module not in TESTS:\n        sortie(f\"Pas de vérification pour le module {module}.\")\n        return 0, 0\n    ok = total = 0\n    for n in [module]:\n        for t in TESTS[n]:\n            total += 1\n            nom = t.fonction + t.appel\n            if not hasattr(mod, t.fonction):\n                sortie(f\"  [ ] {nom} : fonction absente\")\n                continue\n            try:\n                r = _appeler(mod, t)\n            except NotImplementedError:\n                sortie(f\"  [ ] {nom} : à écrire\")\n                continue\n            except Exception as err:\n                sortie(f\"  [x] {nom} : erreur {type(err).__name__} : {err}\")\n                continue\n            bon = t.comparer(r, t.attendu) if t.comparer else _proche(r, t.attendu, t.tol)\n            if bon:\n                ok += 1\n                sortie(f\"  [v] {nom}\")\n            else:\n                sortie(f\"  [x] {nom} : obtenu {r!r}, le calcul à la main donne {_joli(t.attendu)}\")\n    sortie(f\"\\n{ok} / {total} vérifications réussies.\")\n    return ok, total\n\n\ndef _joli(v):\n    if isinstance(v, float):\n        return f\"{v:.6g}\"\n    if isinstance(v, (list, tuple)):\n        return \"(\" + \", \".join(_joli(x) for x in v) + \")\"\n    return repr(v)\n",
 "officiels": [
  {
   "id": "bac26-j1",
   "titre": "Bac 2026, métropole, jour 1",
   "duree": 240,
   "source": "Baccalauréat général, épreuve d'enseignement de spécialité mathématiques, session 2026, 16 juin 2026 (sujet 26-MATJ1ME1)",
   "format": [
    "Durée : 4 heures. Calculatrice autorisée (mode examen actif).",
    "Quatre exercices indépendants, à traiter tous.",
    "Toute trace de recherche, même incomplète, est valorisée : écrire ce qu'on tente."
   ],
   "calculatrice": true,
   "parties": [
    {
     "titre": "Exercice 1 (5 points) : probabilités conditionnelles, variables aléatoires",
     "exercices": [
      {
       "id": "b26-e1-1",
       "titre": "Exercice 1, partie A, question 1",
       "enonce": "Parmi les familles qui traversent, 30 % réservent un emplacement pour un véhicule (V) et, parmi elles, 80 % réservent une cabine (C). 75 % des familles réservent une cabine. Donner P(C), puis construire l'arbre (V, V̄ puis C, C̄) en complétant les probabilités connues.",
       "champs": [
        {
         "type": "nombre",
         "label": "P(C)",
         "valeur": 0.75,
         "tol": 1e-09,
         "affiche": "0,75"
        },
        {
         "type": "nombre",
         "label": "P(V̄)",
         "valeur": 0.7,
         "tol": 1e-09,
         "affiche": "0,7"
        },
        {
         "type": "nombre",
         "label": "P_{V}(C̄)",
         "valeur": 0.2,
         "tol": 1e-09,
         "affiche": "0,2"
        }
       ],
       "correction": [
        "P(C) = 0,75.",
        "Premier niveau : P(V) = 0,3 et P(V̄) = 0,7.",
        "Après V : P_{V}(C) = 0,8 et P_{V}(C̄) = 0,2. Les branches après V̄ se trouvent à la question 4."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e1-2",
       "titre": "Exercice 1, partie A, questions 2 et 3",
       "enonce": "Calculer P(V ∩ C), puis la probabilité qu'une famille qui a réservé une cabine ait aussi réservé un emplacement pour un véhicule.",
       "champs": [
        {
         "type": "nombre",
         "label": "P(V ∩ C)",
         "valeur": 0.24,
         "tol": 1e-09,
         "affiche": "0,24"
        },
        {
         "type": "nombre",
         "label": "P_{C}(V)",
         "valeur": 0.32,
         "tol": 1e-09,
         "affiche": "0,32"
        }
       ],
       "correction": [
        "P(V ∩ C) = P(V) × P_{V}(C) = 0,3 × 0,8 = 0,24.",
        "P_{C}(V) = P(V ∩ C)/P(C) = 0,24/0,75 = 0,32."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e1-3",
       "titre": "Exercice 1, partie A, question 4",
       "enonce": "Déterminer P_{V̄}(C), arrondie à 10^{−2}, et l'interpréter.",
       "champs": [
        {
         "type": "nombre",
         "label": "P_{V̄}(C)",
         "valeur": 0.7285714285714286,
         "tol": 0.006,
         "affiche": "0,728…"
        }
       ],
       "correction": [
        "Probabilités totales : P(C) = P(V ∩ C) + P(V̄ ∩ C), donc P(V̄ ∩ C) = 0,75 − 0,24 = 0,51.",
        "P_{V̄}(C) = 0,51/0,7 = 0,728…, soit 0,73 arrondi à 10^{−2}.",
        "Parmi les familles sans véhicule, environ 73 % réservent une cabine."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e1-4",
       "titre": "Exercice 1, partie B, question 1",
       "enonce": "X (suppléments, en €) prend les valeurs 0, 70, 100, 170 avec les probabilités 0,19 ; 0,06 ; 0,51 ; 0,24. Justifier que E(X) = 96 et V(X) = 3114.",
       "champs": [
        {
         "type": "nombre",
         "label": "E(X²)",
         "valeur": 12330,
         "tol": 1e-09,
         "affiche": "12330"
        }
       ],
       "correction": [
        "E(X) = 0 × 0,19 + 70 × 0,06 + 100 × 0,51 + 170 × 0,24 = 4,2 + 51 + 40,8 = 96.",
        "E(X²) = 4900 × 0,06 + 10 000 × 0,51 + 28 900 × 0,24 = 294 + 5100 + 6936 = 12 330.",
        "V(X) = E(X²) − E(X)² = 12 330 − 9216 = 3114."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e1-5",
       "titre": "Exercice 1, partie B, question 2",
       "enonce": "Y (extras) : E(Y) = 104, V(Y) = 1686, X et Y indépendantes. Une remise de 40 % s'applique à tout. Justifier que Z = 0,6(X + Y), puis que E(Z) = 120 et V(Z) = 1728.",
       "champs": [],
       "correction": [
        "Une baisse de 40 % multiplie par 1 − 0,4 = 0,6 : Z = 0,6(X + Y).",
        "E(Z) = 0,6(E(X) + E(Y)) = 0,6 × 200 = 120.",
        "Indépendantes : V(Z) = 0,6² (V(X) + V(Y)) = 0,36 × 4800 = 1728."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e1-6",
       "titre": "Exercice 1, partie B, question 3",
       "enonce": "Mₙ = (Z₁ + … + Zₙ)/n, les Zᵢ indépendantes de même loi que Z. Montrer que E(Mₙ) = 120 et V(Mₙ) = 1728/n, puis trouver le plus petit n pour lequel Bienaymé-Tchebychev assure P(114 \u003c Mₙ \u003c 126) ≥ 0,85. Interpréter.",
       "champs": [
        {
         "type": "nombre",
         "label": "n",
         "valeur": 320,
         "tol": 1e-09,
         "affiche": "320"
        }
       ],
       "correction": [
        "E(Mₙ) = (1/n) × n × 120 = 120 ; V(Mₙ) = (1/n²) × n × 1728 = 1728/n.",
        "114 \u003c Mₙ \u003c 126 ⇔ |Mₙ − 120| \u003c 6, et P(|Mₙ − 120| ≥ 6) ≤ (1728/n)/6² = 48/n.",
        "Donc P(114 \u003c Mₙ \u003c 126) ≥ 1 − 48/n, et 1 − 48/n ≥ 0,85 ⇔ n ≥ 48/0,15 = 320.",
        "Avec au moins 320 familles, le prix moyen payé est entre 114 € et 126 € avec une probabilité d'au moins 0,85."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    },
    {
     "titre": "Exercice 2 (4 points) : vrai ou faux, espace et dénombrement",
     "exercices": [
      {
       "id": "b26-e2-1",
       "titre": "Exercice 2, affirmation 1",
       "enonce": "Espace muni d'un repère orthonormé. A(3 ; 0 ; 2), B(2 ; 1 ; −3), plan (P) : −x + y − 5z − 0,5 = 0. Affirmation 1 : (P) est orthogonal à (AB) et passe par le milieu de [AB]. Vraie ou fausse ? Justifier.",
       "champs": [
        {
         "type": "choix",
         "label": "affirmation 1",
         "options": [
          "vraie",
          "fausse"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "AB(−1 ; 1 ; −5) est égal au vecteur normal n(−1 ; 1 ; −5) de (P) : (P) est orthogonal à (AB).",
        "Milieu I(2,5 ; 0,5 ; −0,5) : −2,5 + 0,5 + 2,5 − 0,5 = 0, donc I est dans (P).",
        "Affirmation vraie."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e2-2",
       "titre": "Exercice 2, affirmation 2",
       "enonce": "(d) : x = t, y = −1,5 − t, z = 2 − 2t. Affirmation 2 : (d) et (AB) sont sécantes. Vraie ou fausse ?",
       "champs": [
        {
         "type": "choix",
         "label": "affirmation 2",
         "options": [
          "vraie",
          "fausse"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "(AB) : x = 3 − s, y = s, z = 2 − 5s.",
        "Égaler x et y : t = 3 − s et −1,5 − t = s donnent −1,5 − 3 + s = s, soit −4,5 = 0 : impossible.",
        "Aucun point commun (et vecteurs directeurs non colinéaires) : droites non coplanaires. Affirmation fausse."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e2-3",
       "titre": "Exercice 2, affirmation 3",
       "enonce": "C(1,5 ; −3 ; −1). Affirmation 3 : l'angle ACB, arrondi à 10^{−1}, mesure 70,5°. Vraie ou fausse ?",
       "champs": [
        {
         "type": "choix",
         "label": "affirmation 3",
         "options": [
          "vraie",
          "fausse"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "CA(1,5 ; 3 ; 3) et CB(0,5 ; 4 ; −2) : CA · CB = 0,75 + 12 − 6 = 6,75.",
        "‖CA‖ = √20,25 = 4,5 et ‖CB‖ = √20,25 = 4,5.",
        "cos(ACB) = 6,75/20,25 = 1/3, donc ACB = 70,528…° : affirmation vraie."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e2-4",
       "titre": "Exercice 2, affirmation 4",
       "enonce": "Digicodes à 8 touches. Porte A : 3 symboles différents dans l'ordre. Porte B : 4 symboles différents, ordre indifférent. Codes choisis au hasard. Affirmation 4 : Titouan (porte B) a plus de chances d'ouvrir que Clotilde (porte A). Vraie ou fausse ?",
       "champs": [
        {
         "type": "choix",
         "label": "affirmation 4",
         "options": [
          "vraie",
          "fausse"
         ],
         "bon": 0
        }
       ],
       "correction": [
        "Porte A : arrangements, 8 × 7 × 6 = 336 codes, probabilité 1/336.",
        "Porte B : combinaisons, C(8, 4) = 70 codes, probabilité 1/70.",
        "1/70 > 1/336 : affirmation vraie."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    },
    {
     "titre": "Exercice 3 (6 points) : équation différentielle et suite",
     "exercices": [
      {
       "id": "b26-e3-1",
       "titre": "Exercice 3, partie A, questions 1 et 2",
       "enonce": "T est solution de (E) : y' = −0,035y + 0,91 et T(0) = 18 (t en dizaines de minutes). Donner les solutions de (E), puis montrer que T(t) = 26 − 8e^{−0,035t}.",
       "champs": [
        {
         "type": "nombre",
         "label": "solution constante",
         "valeur": 26,
         "tol": 1e-09,
         "affiche": "26"
        }
       ],
       "correction": [
        "y' = ay + b : y(t) = C e^{at} − b/a, avec −b/a = 0,91/0,035 = 26.",
        "Solutions : y(t) = C e^{−0,035t} + 26, C réel.",
        "T(0) = C + 26 = 18, donc C = −8 et T(t) = 26 − 8e^{−0,035t}."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e3-2",
       "titre": "Exercice 3, partie A, question 3",
       "enonce": "Au bout de combien de temps la pièce atteint-elle 20 °C ? Résultat en heures et minutes, à la minute.",
       "champs": [
        {
         "type": "nombre",
         "label": "durée en minutes",
         "valeur": 82,
         "tol": 0.5,
         "affiche": "82"
        }
       ],
       "correction": [
        "26 − 8e^{−0,035t} = 20 ⇔ e^{−0,035t} = 0,75 ⇔ t = −ln(0,75)/0,035.",
        "t = 8,219… dizaines de minutes, soit 82,194… min.",
        "À la minute : 82 min, soit 1 h 22 min."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e3-3",
       "titre": "Exercice 3, partie A, question 4",
       "enonce": "Si le chauffage ne s'éteint pas, la température peut-elle dépasser 28 °C ? Justifier.",
       "champs": [
        {
         "type": "choix",
         "label": "dépasse 28 °C ?",
         "options": [
          "oui",
          "non"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "8e^{−0,035t} > 0, donc T(t) \u003c 26 pour tout t.",
        "La température reste sous 26 °C (elle tend vers 26) : elle ne dépassera jamais 28 °C."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e3-4",
       "titre": "Exercice 3, partie B, questions 1 et 2",
       "enonce": "u₀ = 20 et u_{n+1} = 0,965uₙ + 0,35 + 0,07e^{−0,1n}. Montrer que u₁ = 19,72, puis par récurrence que uₙ > 10 pour tout n.",
       "champs": [
        {
         "type": "nombre",
         "label": "u₁",
         "valeur": 19.72,
         "tol": 1e-06,
         "affiche": "19,72"
        }
       ],
       "correction": [
        "u₁ = 0,965 × 20 + 0,35 + 0,07 = 19,3 + 0,42 = 19,72.",
        "Initialisation : u₀ = 20 > 10.",
        "Hérédité : si uₙ > 10, alors 0,965uₙ > 9,65, donc 0,965uₙ + 0,35 > 10, et 0,07e^{−0,1n} > 0.",
        "Donc u_{n+1} > 10 : la propriété est vraie pour tout n."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e3-5",
       "titre": "Exercice 3, partie B, questions 3 et 4",
       "enonce": "On admet que (uₙ) est décroissante. En déduire qu'elle converge, montrer que sa limite ℓ vérifie ℓ = 0,965ℓ + 0,35, puis calculer ℓ et l'interpréter.",
       "champs": [
        {
         "type": "nombre",
         "label": "ℓ",
         "valeur": 10,
         "tol": 1e-09,
         "affiche": "10"
        }
       ],
       "correction": [
        "Décroissante et minorée par 10 : (uₙ) converge.",
        "e^{−0,1n} tend vers 0 ; en passant à la limite dans la relation : ℓ = 0,965ℓ + 0,35.",
        "0,035ℓ = 0,35, donc ℓ = 10 : sans chauffage, la pièce se refroidirait vers 10 °C."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e3-6",
       "titre": "Exercice 3, partie B, question 5",
       "enonce": "Compléter la fonction Python marche() (lignes « while … », « u = … », « n = … ») pour qu'elle renvoie le nombre de dizaines de minutes à partir duquel le chauffage se remet en marche (u ≤ 18), puis donner ce nombre.",
       "champs": [
        {
         "type": "nombre",
         "label": "n renvoyé",
         "valeur": 8,
         "tol": 1e-09,
         "affiche": "8"
        }
       ],
       "correction": [
        "while u > 18 :",
        "u = 0.965*u + 0.35 + 0.07*exp(-0.1*n)   (avec from math import exp)",
        "n = n + 1",
        "u se calcule avec l'ancienne valeur de n, avant de l'augmenter.",
        "La fonction renvoie 8 : u₇ > 18 et u₈ ≤ 18, le chauffage se relance au bout de 80 minutes."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    },
    {
     "titre": "Exercice 4 (5 points) : logarithme, convexité, intégrale",
     "exercices": [
      {
       "id": "b26-e4-1",
       "titre": "Exercice 4, partie A, questions 1 et 2",
       "enonce": "f(x) = a + b ln(x + 1)/(x + 1) sur ]−1 ; +∞[. La courbe passe par A(0 ; 1) et T_{A} est sa tangente en A (figure). Justifier que a = 1, puis lire f'(0) et le signe de f''(1).",
       "champs": [
        {
         "type": "nombre",
         "label": "f'(0)",
         "valeur": 4,
         "tol": 1e-09,
         "affiche": "4"
        },
        {
         "type": "choix",
         "label": "signe de f''(1)",
         "options": [
          "positif",
          "négatif"
         ],
         "bon": 1
        }
       ],
       "correction": [
        "f(0) = a + b ln(1)/1 = a, et f(0) = 1 : a = 1.",
        "f'(0) est le coefficient directeur de T_{A}, qui passe par (0 ; 1) et (1 ; 5) : f'(0) = 4.",
        "Autour de x = 1, la courbe est sous ses tangentes : f est concave, f''(1) \u003c 0."
       ],
       "indice": "",
       "seance": 1,
       "figure": "b26-ex4"
      },
      {
       "id": "b26-e4-2",
       "titre": "Exercice 4, partie A, question 3",
       "enonce": "Montrer que f'(x) = b(1 − ln(x + 1))/(x + 1)², puis en déduire b.",
       "champs": [
        {
         "type": "nombre",
         "label": "b",
         "valeur": 4,
         "tol": 1e-09,
         "affiche": "4"
        }
       ],
       "correction": [
        "Quotient u/v avec u = b ln(x + 1), u' = b/(x + 1), v = x + 1, v' = 1.",
        "f'(x) = (b/(x + 1) × (x + 1) − b ln(x + 1))/(x + 1)² = b(1 − ln(x + 1))/(x + 1)².",
        "f'(0) = b(1 − 0)/1 = b, et f'(0) = 4 : b = 4."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e4-3",
       "titre": "Exercice 4, partie B, questions 1 et 2",
       "enonce": "Désormais f(x) = 1 + 4 ln(x + 1)/(x + 1). Justifier que y = 1 est asymptote, puis résoudre 1 − ln(x + 1) > 0 sur ]−1 ; +∞[.",
       "champs": [
        {
         "type": "nombre",
         "label": "borne droite",
         "valeur": 1.718281828459045,
         "tol": 0.006,
         "affiche": "1,718…"
        }
       ],
       "correction": [
        "Avec X = x + 1 → +∞ : ln(X)/X → 0 (croissances comparées), donc f(x) → 1 : asymptote y = 1 en +∞.",
        "1 − ln(x + 1) > 0 ⇔ ln(x + 1) \u003c 1 ⇔ x + 1 \u003c e ⇔ x \u003c e − 1.",
        "Solutions : ]−1 ; e − 1[."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e4-4",
       "titre": "Exercice 4, partie B, question 3",
       "enonce": "lim f = −∞ en −1. Dresser le tableau de variations complet de f avec la valeur exacte de son extremum.",
       "champs": [
        {
         "type": "nombre",
         "label": "maximum",
         "valeur": 2.4715177646857693,
         "tol": 0.006,
         "affiche": "2,471…"
        }
       ],
       "correction": [
        "f'(x) a le signe de 1 − ln(x + 1) ((x + 1)² > 0 et b = 4 > 0).",
        "f croît sur ]−1 ; e − 1], décroît sur [e − 1 ; +∞[.",
        "Maximum : f(e − 1) = 1 + 4 ln(e)/e = 1 + 4/e = 2,471…",
        "Limites : −∞ en −1, 1 en +∞."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e4-5",
       "titre": "Exercice 4, partie B, question 4",
       "enonce": "Montrer que f(x) = 1,5 a une unique solution α dans [2 ; +∞[ et en donner une valeur arrondie à 10^{−1}.",
       "champs": [
        {
         "type": "nombre",
         "label": "α",
         "valeur": 25.09348547661149,
         "tol": 0.06,
         "affiche": "25,093…"
        }
       ],
       "correction": [
        "2 > e − 1 : f est continue et strictement décroissante sur [2 ; +∞[.",
        "f(2) = 1 + 4 ln(3)/3 = 2,464… > 1,5 et f tend vers 1 \u003c 1,5 en +∞.",
        "Corollaire du TVI : une unique solution α.",
        "Calculatrice : f(25) = 1,501… > 1,5 et f(25,1) = 1,499… \u003c 1,5. α = 25,093…, soit 25,1 à 10^{−1}."
       ],
       "indice": "",
       "seance": 1
      },
      {
       "id": "b26-e4-6",
       "titre": "Exercice 4, partie B, question 5",
       "enonce": "Montrer que ∫₀² ln(x + 1)/(x + 1) dx = (ln 3)²/2, puis calculer l'aire du domaine entre l'axe des abscisses, la courbe, l'axe des ordonnées et la droite x = 2.",
       "champs": [
        {
         "type": "nombre",
         "label": "aire",
         "valeur": 4.413897921625164,
         "tol": 0.006,
         "affiche": "4,413…"
        }
       ],
       "correction": [
        "ln(x + 1)/(x + 1) = u'u avec u = ln(x + 1) : primitive u²/2, d'où [(ln(x + 1))²/2]₀² = (ln 3)²/2.",
        "Sur [0 ; 2], f ≥ 1 > 0 : l'aire est ∫₀² f(x) dx = ∫₀² 1 dx + 4 × (ln 3)²/2.",
        "Aire = 2 + 2(ln 3)² = 4,413… u.a."
       ],
       "indice": "",
       "seance": 1
      }
     ]
    }
   ]
  }
 ]
};
