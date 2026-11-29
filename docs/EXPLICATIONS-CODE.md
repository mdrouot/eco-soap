# Explications du code : préparer l'oral

Le jury peut demander à **n'importe lequel d'entre nous** d'expliquer **n'importe quelle partie** du code.
Ce document explique chaque fichier et chaque fonction, d'où vient chaque technique (section du guide, ou source
si c'est hors cours) et quel concept du cours elle illustre.

---

## 1. Organisation des fichiers

```
index.html ... employee.html   13 pages HTML (toutes au même niveau)
style.css                      la seule feuille de style (18 sections commentées)
myscripts.js                   le seul fichier JavaScript (12 sections, une par page)
images/                        photos (compressées), logo.svg, avatars des fondateurs (SVG), image d'aperçu de la vidéo
videos/                        la petite vidéo de l'accueil (soap-video.mp4, 0,6 Mo)
docs/                          ces notes (PAS dans le zip à rendre)
```

**Toutes les pages ont la même structure :**
1. `<head>` : `meta charset` (UTF-8 pour les accents et le symbole €), `meta viewport` (adapté au téléphone), `<title>`, lien vers `style.css`, `<script src="myscripts.js" defer>`.
   - `defer` (JS Guide 1.1) : le navigateur exécute le script **après** avoir lu tout le HTML. `getElementById` trouve donc bien les éléments.
2. `<header id="topbar">` : le logo et la nav. La nav est une **liste** `<ul id="navigation">` (CSS Guide 4.8) avec trois menus déroulants.
3. Le contenu de la page dans `<main>`.
4. Le bouton fixe « Ask EcoBot » et le `<footer>`, identique partout.

**Pourquoi des menus déroulants ?** Le brief demande que *toutes* les pages soient accessibles depuis la barre de navigation. Avec 13 pages, une barre simple serait illisible. On a donc regroupé :
- **Shop** : boutique, fiches produits ;
- **About** : histoire, éthique, vie privée ;
- **Account** : inscription et paiement, login, espace employé.

---

## 2. Le CSS (style.css), ce qu'il faut savoir expliquer

| Technique | Où | D'où ça vient |
|---|---|---|
| Sélecteurs élément / `.classe` / `#id` | partout | CSS Guide 4.9 |
| `:link`, `:visited`, `:hover`, `:active`, dans cet ordre | liens de la nav | CSS Guide 4.10.5 |
| Nav en flexbox (`display: flex; gap`) | `#topbar`, `#navigation` | Positioning & Tables, leçon 04 |
| Box model (`margin`, `padding`, `border`) | cartes, formulaires | Positioning & Tables, leçons 05 à 07 |
| `float: left` + `overflow: hidden` + `clear: both` | profils des fondateurs (about) | CSS Guide 4.10 et 4.11 |
| `position: relative` (parent) + `absolute` (enfant) | badges « Upcycled / New », menus déroulants, tag « Video », devise posée sur la photo du hero | Positioning & Tables, leçon 09 |
| `position: fixed` | bouton « Ask EcoBot » | Positioning & Tables, leçon 08 |
| `transition-duration` + `transform: scale()` | survol des boutons et des cartes | Positioning & Tables, leçon 10 |
| Tableaux : `border-collapse`, `colspan`, `rowspan` | supply chain, métriques, impact, partenaires | Positioning & Tables, leçons 11 à 13 |
| `rgba(...)` (couleur un peu transparente) | fond vert de la devise sur le hero | CSS Guide 4.5 |

**Le hero de l'accueil** est une seule photo (des mains gantées qui découpent un bloc au couteau sur un plan de travail en bois : le travail artisanal ; c'est en réalité du chocolat, et le crédit sur `privacy.html` le dit honnêtement) dans une balise `<img>`, avec un texte alternatif. La boîte `.hero` est en `position: relative` et la devise `.hero-title` en `position: absolute` (`left` et `bottom`) : elle reste dans le coin bas gauche de la photo.

**La vidéo de l'accueil** est un fichier à nous (`videos/soap-video.mp4`), lu avec la balise HTML5 `<video>` (hors guide, source w3schools) :
- `controls` affiche les boutons lecture / pause ; `poster="images/video-poster.jpg"` est l'image affichée avant la lecture ;
- `preload="none"` : rien n'est téléchargé tant qu'on n'appuie pas sur lecture (éco-conception) ;
- pourquoi pas l'`<iframe>` YouTube du guide (HTML Guide 5.11) ? Depuis 2025, YouTube refuse de lire une vidéo intégrée dans une page ouverte comme un fichier (double-clic sur `index.html`) : il affiche « Erreur 153 ». Or c'est exactement comme ça que le prof ouvre le site. Le reportage de l'AFP reste accessible par un simple lien.

**La carte** (`about.html`) reste une `<iframe>` Google Maps (HTML Guide 5.12), centrée sur notre adresse. Elle marche aussi quand la page est ouverte comme un fichier.

**Hors cours, chaque fois commenté dans le CSS :**
- `flex-wrap: wrap` (les cartes passent à la ligne) ;
- `object-fit: cover` (recadrer une photo sans la déformer : la photo du hero et celles des cartes) et `object-position` (choisir la partie de la photo du hero qu'on garde) ;
- sur téléphone, les tableaux larges défilent de côté dans leur propre cadre (`display: block` + `overflow-x: auto`), au lieu d'élargir toute la page ;
- `order` (dans un conteneur flex, l'élément au plus petit `order` passe en premier : la fiche conseillée par le quiz remonte) ;
- `:focus-within` (le menu s'ouvre aussi au clavier) ;
- `:nth-child(even)` (une ligne sur deux colorée) ;
- `@keyframes` (le titre du hero apparaît, les barres d'impact grandissent) ;
- `@media (max-width: 760px)` (sur téléphone, les colonnes s'empilent).

**La palette** est justifiée en tête du fichier (case §6.2) :
- vert forêt pour les éléments principaux ;
- blanc organique pour les fonds ;
- vert vif pour les boutons, assez foncé pour garder un contraste d'au moins 4.5:1 avec le texte blanc.

**Le mode éco** est une classe `eco-mode` ajoutée sur `<body>` par le JS. Quand elle est là :
- les règles `.eco-mode .photo { display: none; }` cachent les photos décoratives ;
- la photo du hero est cachée (`.eco-mode .hero-photo`) et la devise repasse dans le flux normal (`position: static`) sur le fond vert ;
- les animations sont désactivées.

---

## 3. Le JavaScript (myscripts.js), fonction par fonction

### Les bases qu'on retrouve dans toutes les fonctions (JS Guide)
- `document.getElementById("x").value` lit ce que l'utilisateur a tapé. **C'est toujours du texte.**
- `Number(...)` transforme ce texte en nombre, et `isNaN(...)` vérifie que c'est bien un nombre (JS Guide 2.6 et §3).
- `.trim()` enlève les espaces au début et à la fin.
- `if / else if / else` vérifie les règles l'une après l'autre (JS Guide 2.2 à 2.4).
- `.innerHTML = "..."` écrit le résultat dans la page. Les morceaux de texte sont collés avec `+`.
- `toFixed(2)` arrondit à 2 décimales.
- `return false;` à la fin d'une fonction de formulaire empêche la page de se recharger (JS Guide §2).
- `const` sert pour une valeur qui ne change pas, `let` pour une valeur qu'on modifie ensuite (par exemple `let rating;`).

### Section 1 : code commun à toutes les pages
- **Les prix** sont écrits **une seule fois** (`const coffeePrice = 7.90;` etc.). Le panier et le paiement utilisent donc les mêmes valeurs : pas de « hardcoding » répété.
- **`showError(boxId, text)` / `showSuccess(boxId, text)`** écrivent un message en rouge ou en vert.
  - `boxId` et `text` sont des **paramètres** : les valeurs données entre parenthèses quand on appelle la fonction.
  - C'est une petite extension du guide, qui n'utilise que des fonctions sans paramètre. Ça évite de répéter 3 lignes à chaque message.
- **`startPage()`** est appelée tout en bas du fichier, une fois par page. Elle :
  1. écrit l'année dans le footer (`new Date().getFullYear()`, JS Guide 1.8) ;
  2. met à jour le compteur du panier ;
  3. remet le mode éco si on l'avait activé ;
  4. remplit le panier ou le récapitulatif de commande, mais seulement sur la page concernée.

     `getElementById` renvoie `null` quand l'élément n'existe pas sur la page, d'où le test `!== null`.
- **`toggleEcoMode()`** :
  - `classList.toggle("eco-mode")` (JS Guide 1.6) ajoute la classe si elle est absente et l'enlève si elle est présente ;
  - le choix est mémorisé dans `localStorage` sous la forme `"on"` ou `"off"`.

### Section 2 : le panier (localStorage)
- **`localStorage`** (hors cours, source : w3schools) est un petit espace de stockage dans le navigateur. On y écrit avec `setItem("clé", valeur)` et on y lit avec `getItem("clé")`. Les données restent quand on change de page.
- Il y a **une clé par savon** : `coffeeQty`, `aloeQty`… Ainsi, pas besoin de tableaux ni de JSON (non enseignés).
- **`getQuantity(product)`** fait `Number(localStorage.getItem(product + "Qty"))`. Si rien n'est enregistré, `getItem` donne `null` et `Number(null)` donne `0`.
- **`getItemCount()`** additionne les 6 quantités.
- **`getCartSubtotal()`** additionne les 6 « quantité × prix ».
- **`addToCart(product, productName)`** lit la quantité, ajoute 1, enregistre, met à jour le compteur et affiche un message.
  - Le bouton s'écrit `onclick="addToCart('coffee', 'Coffee Soap')"`. On utilise des guillemets simples dans l'attribut, qui lui est entre guillemets doubles.

### Section 3 : la page panier (cart.html)
- **`showLine(product, price)`** remplit une ligne du tableau.
  - Les id sont construits par concaténation : `product + "Input"` donne `"coffeeInput"`.
- **`showCart()`** appelle `showLine` 6 fois, puis affiche le sous-total.
- **`saveQuantity(product)`** refuse les quantités non entières, grâce à l'opérateur **`%`** (reste de la division) : `2.5 % 1` vaut `0.5`, donc ce n'est pas un nombre entier. Elle renvoie `true` ou `false`.
- **`changeQuantity(product)`** met le panier à jour **dès qu'on change une quantité**, sans bouton.
  - Chaque case porte l'attribut `oninput="changeQuantity('coffee')"` (hors cours, source w3schools) : `oninput` lance la fonction à chaque modification de la case (frappe au clavier ou petites flèches). C'est le même principe que `onchange` pour le trajet du calculateur, mais immédiat.
  - Étape 1 : si la case est vide (le client est en train d'effacer pour retaper), on attend (`return;`).
  - Étape 2 : `saveQuantity` enregistre la valeur ; si elle est refusée (2.5 ou -1), on affiche une erreur et on s'arrête.
  - Étape 3 : `showCart()` redessine le tableau (totaux des lignes, sous-total) et `updateCartCount()` met à jour le compteur de la nav.
- **`emptyCart()`** remet les 6 quantités à 0, et **`clearCart()`** fait la même chose puis redessine le tableau.

### Section 4 : le calculateur carbone (products.html)
C'est l'exemple du JS Guide §3, adapté au savon et à la méthode du cas (§6.3).

**`calculateCarbon()`**, en 7 étapes numérotées dans le code :
1. Lire les 4 champs : nombre de savons, poids d'un savon (2e champ, « Try it c »), distance, mode.
2. Valider : tout doit être un nombre supérieur à 0, sinon message d'erreur.
3. Choisir le facteur d'émission avec `if / else if / else` :
   - mer `0.008`, route `0.12`, avion `0.21` kg CO₂ par tonne-km ;
   - la source est en commentaire (McKinnon et al. 2015, cité dans le cas).
4. Calculer :
   - `tonnes = soaps * weight / 1000` ;
   - `totalKg = tonnes * distance * factor` ;
   - `seaKg` = le même trajet par bateau, pour comparer.
5. Donner une note : Low si ≤ 0.05 kg, Medium si ≤ 0.5 kg, sinon High. La couleur change avec `style.color` (« Try it a »).
6. Afficher la phrase. Si le mode n'est pas la mer, on ajoute la comparaison « X times less ».
7. Ajouter la classe `result-box` avec `classList.add` (« Try it d »).

**Les deux fonctions annexes :**
- `resetCarbon()` remet les valeurs par défaut (« Try it b »). `classList.remove` est l'inverse de `classList.add`.
- `fillJourney()` est appelée par `onchange` quand on choisit un trajet d'exemple. Elle remplit la distance et le mode.

**Tests à connaître**, dans l'esprit du tableau p.30 du guide :

| Savons | Poids | Distance | Mode | Résultat attendu |
|---|---|---|---|---|
| 1 | 0.4 | 9200 | air | 0.773 kg, High impact (question 6 du cas) |
| 1 | 0.4 | 9200 | sea | 0.029 kg, Low impact (26 fois moins) |
| 1 | 0.12 | 465 | road | 0.007 kg, Low impact (Lyon → Paris) |
| vide / 0 / -5 | | | | message d'erreur |

**Pourquoi l'avertissement est si visible :** c'est le cœur du cas (« the disclaimer is where our credibility lives »). Un outil limité mais honnête vaut mieux qu'un outil qui prétend tout mesurer.

### Section 5 : le quiz « Which soap? » (product.html)
- **`findMySoap()`** lit 3 menus déroulants, vérifie qu'ils sont remplis, puis applique des règles `if / else if`, de la plus importante à la moins importante.
- C'est un **expert system** (cours S8 p.13) : des règles écrites à la main. Ce n'est **pas** du machine learning : il n'apprend rien.
- **La fiche conseillée remonte en haut des fiches** :
  - les 6 fiches sont dans `<div id="sheets">`, un conteneur flex en colonne (`style.css`, section 6) ;
  - `resetSheet(product)` remet une fiche à sa place (`style.order = "0"`) et enlève le cadre vert (`classList.remove("recommended")`). On l'appelle pour les 6 fiches, au cas où on refait le quiz ;
  - puis la fiche choisie reçoit `style.order = "-1"` : le plus petit `order` passe en premier, juste sous le quiz ;
  - `classList.add("recommended")` ajoute le cadre vert et fait apparaître l'étiquette « Recommended for you by the quiz » (cachée par défaut avec `display: none`).

### Section 6 : inscription et paiement (regpay.html)

Le barème demande un `if`, des variables et des opérateurs. Les voici.

**`registerCustomer()`**
- **Variables** : `firstName`, `email`, `password`…
- **`.checked`** (hors cours) vaut `true` si la case est cochée.
- **Opérateurs** : `===`, `!==`, `<`, `||`, `+`.
- **`.includes("@")`** (hors cours) vaut `true` si le texte contient « @ ».
- **Ordre des vérifications** :
  1. champs vides ;
  2. e-mail sans @ ;
  3. mot de passe de moins de 8 caractères ;
  4. mots de passe différents ;
  5. consentement non coché, puis message « Thank you for registering, … ! ».

  Le consentement est une case **non cochée par défaut** : c'est le consentement éclairé du RGPD (S7).

**`showOrderSummary()`** calcule la commande et l'affiche :
- le sous-total vient du panier ;
- la livraison est choisie par `if / else if / else` (vélo 2.90 / relais 3.90 / domicile 5.90), et elle est gratuite si `subtotal >= 40` ;
- le code `ECOB10` donne `discount = subtotal * 0.10`. `.toUpperCase()` accepte aussi « ecob10 » ;
- `total = subtotal - discount + deliveryCost` ;
- la TVA incluse vaut `vat = total / 1.2 * 0.2`, puisque nos prix sont TTC à 20 % ;
- elle **renvoie** le total (`return total;`) pour que `payNow()` puisse l'utiliser.

**`payNow()`** :
- recalcule le total, puis vérifie : panier vide ? adresse ? nom ? carte de 16 chiffres (`cardNumber.length !== 16`) ? date d'expiration ? CVC de 3 chiffres ?
- si tout est bon, affiche la confirmation avec le montant, puis vide le panier (`emptyCart()`).

**Trois boutons appellent une fonction JS** sur cette page :
- « Create my account » → `registerCustomer()` ;
- « Update the total » → `showOrderSummary()` ;
- « Pay now » → `payNow()`.

### Section 7 : la FAQ et EcoBot (faq.html)

**`toggleAnswer(answerId)`** affiche ou cache une réponse (`classList.toggle("hidden")`, JS Guide 1.6).

**`askEcoBot()`** :
- met la question en minuscules (`.toLowerCase()`) ;
- cherche des mots-clés avec `.includes()` dans une suite de `if / else if` (par exemple « maker », « made » → qui fabrique nos savons ; « deliver » → la livraison) ;
- affiche la réponse préparée par l'équipe ;
- si aucun mot-clé n'est trouvé, renvoie vers un humain (le formulaire).

**Pourquoi pas une vraie IA (ChatGPT) ?**
1. **Sécurité** : il faudrait mettre une clé d'API dans le JavaScript, et n'importe qui peut lire le code d'une page web (S7, application security).
2. **Énergie** : un gros modèle tourne dans des data centres ; EcoBot tourne dans le navigateur.
3. **Honnêteté** : une IA générative peut inventer un chiffre, et sur un site durable un chiffre inventé, c'est du greenwashing.
4. **Hors ligne** : le site doit fonctionner en ouvrant simplement `index.html`.

**`sendFeedback()`** valide le formulaire. Si la note est ≤ 2, le message promet un suivi personnel : c'est l'idée du CRM, la relation client après l'achat (S5).

### Sections 8 à 12 : les autres pages
- **`subscribeNewsletter()`** (accueil) vérifie l'e-mail puis confirme l'inscription.
- **`joinPartner()`** (partenaires) a un `if` imbriqué selon le type de partenaire (fabricant de savon, café, ferme, boutique, coursier). Pour un café :
  - `soapsPerMonth = kg * 1000 * 4 / 10` (10 g de marc par savon, 4 semaines par mois) ;
  - `kgPerYear = kg * 52`.

  Pour un fabricant de savon, le message annonce la visite de Macéo et les 75 % du prix gardés par le fabricant.
- **`calculatePackaging()`** (impact) : `plasticSaved = bottles * 25`. Les hypothèses sont affichées sur la page.
- **`loginUser()`** : démo, aucun vrai compte n'est vérifié. Un employé reçoit le lien vers le tableau de bord.
- **`calculateStock()`** : prix × quantité.
- **`checkRestock()`** : décision « structurée » à partir des données opérationnelles (pyramide TPS → MIS, S5) :
  - en dessous de 40, il faut commander `150 - stock` savons au fabricant (`toOrder`) ; pour le Coffee Soap seulement (`if (product === "Coffee Soaps")`), le message ajoute les kg de marc à apporter ;
  - en dessous de 80, prévoir la prochaine commande ;
  - sinon, rien à faire.

---

## 4. Ce qu'on a fait « au-delà du cours » (le brief le demande)

Chaque élément est commenté dans le code, avec une source quand c'est utile.

| Élément | Pourquoi |
|---|---|
| Menus déroulants (position + `:hover` / `:focus-within`) | les 13 pages restent dans la nav |
| Panier persistant (localStorage), mis à jour dès qu'on change une quantité (`oninput`) | un vrai parcours achat → panier → paiement |
| EcoBot (expert system) | aide immédiate, présentée honnêtement |
| Quiz « Which soap? » (la fiche conseillée remonte grâce à `order`) | recommandation par règles |
| Mode éco | éco-conception du site lui-même |
| Animations (`@keyframes`) et responsive (`@media`) | design soigné, site utilisable sur téléphone (plus de 65 % du trafic selon le cas) |
| Labels « transparency » sur chaque produit | transparence structurelle (cas) |

---

## 5. Questions probables du jury, et nos réponses

1. **« Comment votre site est-il une plateforme ? »** EcoBrand ne fabrique pas de savon. Il met en relation des acteurs indépendants :
   - 6 petits fabricants de savon en France, des cafés, des agriculteurs et des coursiers (côté offre) ;
   - clients, boutiques, hôtels, ferme à champignons et associations (côté demande).

   EcoBrand est l'intermédiaire technologique au milieu (tableau de `partners.html`, cours S3) : il vérifie et publie les données des fabricants, encaisse les paiements, regroupe les savons dans son hub de Gerland et livre. Il garde 25 % du prix (le fabricant garde 75 %). Plus il y a de fabricants, plus il y a de choix, donc de clients, donc de ventes pour chaque fabricant : c'est un effet de réseau croisé. On est passé d'un modèle **pipeline** (en 2025, on fabriquait nous-mêmes) à une **plateforme** (2026).
2. **« Comment fonctionne votre calculateur ? »** Poids en tonnes × distance × facteur du mode de transport, avec des facteurs sourcés.
   - Il ne compte **que** le transport, et on l'écrit clairement.
   - Démo : 0.4 kg sur 9200 km donne 0.773 kg en avion et 0.029 kg en bateau.
3. **« Pourquoi `return false;` ? »** Pour que le formulaire ne recharge pas la page, ce qui effacerait le message.
4. **« Où sont stockées les données du panier ? »** Dans le `localStorage` du navigateur du client : rien n'est envoyé à un serveur.
5. **« Pourquoi `Number()` ? »** `.value` renvoie toujours du texte : `"2" + "2"` donne `"22"`, alors que `2 + 2` donne `4`.
6. **« Quelle différence entre un id et une classe ? »** Un id est unique sur la page (la nav, le calculateur). Une classe se répète (les cartes, les boutons).
7. **« Pourquoi le badge reste dans le coin de la carte ? »** La carte est en `position: relative` et le badge en `position: absolute` : il se place par rapport à la carte.
8. **« Votre site fait-il du greenwashing ? »** Non :
   - chaque chiffre a une méthode ou une source ;
   - on dit quand c'est une estimation ;
   - on liste nos limites (« What we have not solved yet ») ;
   - on n'utilise pas de mots vagues comme « eco-friendly ».
9. **« Et le RGPD ? »**
   - Une notice d'information à côté du formulaire et une case de consentement non pré-cochée.
   - Le minimum de données, un tableau donnée / finalité / durée sur `privacy.html`.
   - Aucun cookie de suivi.
10. **« Quelle sécurité pour le mot de passe ? »** Ici c'est une démo.
    - Sur un vrai site, il faudrait HTTPS, un mot de passe chiffré (hashé) et un prestataire de paiement certifié.
    - Limite connue : `innerHTML` avec le texte tapé par l'utilisateur ne poserait un risque (XSS) que sur un vrai site avec serveur. Ici, le message ne s'affiche qu'à la personne qui l'a tapé.
11. **« Pourquoi votre CO₂ de transport moyen augmente entre 2025 et 2026 (3.4 g → 4.2 g) ? »** Parce que la méthode compte maintenant aussi le trajet du savon fini, de chaque fabricant jusqu'à notre hub de Lyon. En 2025, on fabriquait à Lyon, donc ce trajet n'existait pas. On l'écrit sous le tableau d'`impact.html` : une méthode plus complète, pas un moins bon résultat. Cacher ce chiffre serait du greenwashing.
12. **« Qu'est-ce qui pèse le plus dans le transport ? »** Le savon fini (120 g), pas les ingrédients exotiques : le matcha fait 16 000 km en bateau mais n'émet que 0.26 g, car il n'y en a que 2 g et le bateau est très efficace. Le trajet Grasse → Lyon (470 km en camion) émet 6.77 g. C'est pour ça qu'on cherche des fabricants proches de Lyon.
13. **« Pourquoi une balise `<video>` et pas une vidéo YouTube comme dans le guide ? »** Parce que YouTube bloque maintenant ses vidéos intégrées quand la page est ouverte comme un fichier (« Erreur 153 »). Notre fichier de 0,6 Mo marche partout, même hors ligne, ne dépose aucun cookie YouTube (privacy) et ne se télécharge que si on appuie sur lecture (`preload="none"`).
14. **« Avez-vous utilisé l'IA ? »** Oui, et le site le dit (crédits de `privacy.html`, charte de `ethics.html`) : on a travaillé avec un assistant IA (Claude), on a relu chaque suggestion, vérifié chaque chiffre, et chacun de nous peut expliquer chaque ligne. C'est cohérent avec notre charte : pas de texte d'IA publié sans vérification humaine.

---

## 6. Préparer le zip à rendre

Le zip ne doit contenir que le site, sans `.git`, `docs/` ni le dossier de cours. Depuis le dossier du projet, dans le terminal :

```
zip -r EcoBrand-site.zip index.html products.html product.html about.html partners.html impact.html faq.html regpay.html cart.html login.html employee.html ethics.html privacy.html style.css myscripts.js images videos
```

Avant de rendre, ouvrir `index.html` (double-clic) et cliquer sur tous les liens de la nav.
