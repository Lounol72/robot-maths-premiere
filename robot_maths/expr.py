"""Lecture d'une réponse tapée par l'élève : « 3,61 », « √13 », « 5π/6 », « -2,25 % ».

La même grammaire est réécrite en JavaScript dans web/index.html :
les deux doivent accepter et refuser les mêmes réponses.
"""

import math

_FONCTIONS = {"sqrt": math.sqrt, "racine": math.sqrt, "cos": math.cos,
              "sin": math.sin, "exp": math.exp, "ln": math.log}


class ReponseIllisible(ValueError):
    pass


def _normaliser(texte):
    t = texte.strip().lower()
    for a, b in (("−", "-"), ("–", "-"), ("×", "*"), ("·", "*"), ("÷", "/"),
                 ("²", "^2"), ("³", "^3"), ("√", "sqrt"), ("π", "pi"),
                 ("%", ""), ("°", ""), (" ", ""), ("\u202f", ""), ("\u00a0", "")):
        t = t.replace(a, b)
    return t.replace(",", ".")


def _jetons(t):
    i, sortie = 0, []
    while i < len(t):
        c = t[i]
        if c.isdigit() or c == ".":
            j = i
            while j < len(t) and (t[j].isdigit() or t[j] == "."):
                j += 1
            morceau = t[i:j]
            if morceau.count(".") > 1 or morceau == ".":
                raise ReponseIllisible(morceau)
            sortie.append(("n", float(morceau)))
            i = j
        elif c.isalpha():
            j = i
            while j < len(t) and t[j].isalpha():
                j += 1
            mot = t[i:j]
            # « 2pie » n'existe pas : on découpe les mots connus de gauche à droite
            while mot:
                for connu in ("racine", "sqrt", "exp", "cos", "sin", "ln", "pi", "e"):
                    if mot.startswith(connu):
                        sortie.append(("f", connu) if connu in _FONCTIONS else ("c", connu))
                        mot = mot[len(connu):]
                        break
                else:
                    raise ReponseIllisible(mot)
            i = j
        elif c in "+-*/^()":
            sortie.append(("o", c))
            i += 1
        else:
            raise ReponseIllisible(c)
    return sortie


class _Lecteur:
    def __init__(self, jetons):
        self.j, self.i = jetons, 0

    def voir(self):
        return self.j[self.i] if self.i < len(self.j) else (None, None)

    def prendre(self):
        x = self.voir()
        self.i += 1
        return x

    def somme(self):
        v = self.produit()
        while self.voir() in (("o", "+"), ("o", "-")):
            v = v + self.produit() if self.prendre()[1] == "+" else v - self.produit()
        return v

    def produit(self):
        v = self.signe()
        while True:
            k, s = self.voir()
            if (k, s) in (("o", "*"), ("o", "/")):
                self.prendre()
                d = self.signe()
                if s == "/" and d == 0:
                    raise ReponseIllisible("division par zéro")
                v = v * d if s == "*" else v / d
            elif k in ("n", "c", "f") or (k, s) == ("o", "("):
                v = v * self.puissance()  # multiplication sous-entendue : 5pi, 2sqrt(3)
            else:
                return v

    def signe(self):
        if self.voir() == ("o", "-"):
            self.prendre()
            return -self.signe()
        if self.voir() == ("o", "+"):
            self.prendre()
            return self.signe()
        return self.puissance()

    def puissance(self):
        base = self.atome()
        if self.voir() == ("o", "^"):
            self.prendre()
            return base ** self.signe()
        return base

    def atome(self):
        k, s = self.prendre()
        if k == "n":
            return s
        if k == "c":
            return math.pi if s == "pi" else math.e
        if k == "f":
            return _FONCTIONS[s](self.atome_ou_puissance())
        if (k, s) == ("o", "("):
            v = self.somme()
            if self.prendre() != ("o", ")"):
                raise ReponseIllisible("parenthèse")
            return v
        raise ReponseIllisible(str(s))

    def atome_ou_puissance(self):
        # sqrt13, sqrt(13), sqrt 2^2 : l'argument est un atome éventuellement élevé à une puissance
        return self.puissance()


def lire(texte):
    """Renvoie la valeur numérique de la réponse, ou lève ReponseIllisible."""
    t = _normaliser(texte)
    if not t:
        raise ReponseIllisible("vide")
    lecteur = _Lecteur(_jetons(t))
    try:
        v = lecteur.somme()
    except (ZeroDivisionError, OverflowError, ValueError) as err:
        raise ReponseIllisible(str(err)) from err
    if lecteur.i != len(lecteur.j) or isinstance(v, complex) or not math.isfinite(v):
        raise ReponseIllisible(texte)
    return v


def tolerance(champ):
    if "tol" in champ:
        return champ["tol"]
    v = champ["valeur"]
    if isinstance(v, int):
        return 1e-9
    # on accepte une réponse arrondie ou tronquée au centième (au dixième au-delà de 10)
    return 0.006 if abs(v) < 10 else 0.1


def juste(champ, texte):
    """True / False pour un champ numérique ; lève ReponseIllisible si la saisie n'est pas un nombre."""
    return abs(lire(texte) - champ["valeur"]) <= tolerance(champ) + 1e-12
