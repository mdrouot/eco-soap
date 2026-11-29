# Notes de projet : EcoBrand (4S1ISW, emlyon)

Résumé de ce qu'il faut garder en tête : le brief, le cas, les cours et les règles de code.
Ce dossier `docs/` ne fait **pas** partie du zip à rendre (voir `EXPLICATIONS-CODE.md`, dernière section).

## 1. Le brief (Final Project.pdf) et le barème /30

| Exigence | Où dans notre site |
|---|---|
| 10 à 15 pages HTML, un seul dossier, `index.html` s'ouvre directement | 13 pages, chemins relatifs |
| Toutes les pages dans la barre de navigation, pas de cul-de-sac | nav identique sur les 13 pages (menus déroulants) + footer |
| Plateforme = intermédiaire entre au moins 2 acteurs indépendants | `partners.html`, « How the platform works » sur l'accueil |
| `index.html` : « who we are » ≥ 150 mots + mission + coordonnées | section `#who-we-are` (204 mots), mission, `#contact` |
| `products.html` : produits, infos durabilité, profils supply chain, calculateur carbone | sections `#range`, `#supply-chain`, `#calculator` |
| `faq.html` : FAQ propre au projet + formulaire de feedback à la fin | 12 questions + EcoBot + `#feedback` |
| `regpay.html` : inscription + paiement, ≥ 2 boutons qui appellent une fonction JS avec `if`, variable, opérateur | `registerCustomer()`, `showOrderSummary()`, `payNow()` |

Barème :
- **Contenu (10 points)** : cible et objectif 3, information 3, typographie 2, orthographe 2.
- **Structure (8 points)** : cohérence 2, branding 2, créativité 2, navigation 2.
- **Code (12 points)** : HTML 3, CSS 3, JS produits 3, JS regpay 3.
- **Oral** : n'importe quel membre peut être interrogé sur n'importe quelle partie du code.

## 2. Le cas EcoBrand (SAGE Business Cases)

- Entreprise sociale de **Gerland, Lyon**. Devise **« EcoBrand for the Planet! »**, hashtag **#EcoB**. Dans le cas, c'est une marque de mode. Nous, on fait du savon (validé par le prof).
- Le problème : un site d'une page, c'est « a brochure, not a platform ». C'est l'**information gap** : les clients veulent du durable mais ne peuvent pas vérifier.
- Thème central : **anti-greenwashing**. La **transparence structurelle** (données, sources, limites) compte plus que le design vert.
- **3 groupes d'utilisateurs** : les clients, les producteurs/fournisseurs, EcoBrand elle-même (qui apprend des retours).
- **Calculateur (§6.3)** : transport uniquement. CO₂ (kg) = poids (t) × distance (km) × facteur.
  - Facteurs : **avion 0,21 · mer 0,008 · route 0,12 kg CO₂ par tonne-km** (McKinnon et al., 2015).
  - L'**avertissement** sur ce qui est exclu est « the most important thing on the calculator ».
- Éléments attendus :
  - vidéo et carte intégrées ;
  - nav en flexbox avec logo ;
  - profils des fondateurs en float ;
  - badge « Certified » positionné ;
  - tableaux de données d'impact ;
  - newsletter ;
  - balises sémantiques.
- Lois citées :
  - **loi AGEC (2020)** : pas de destruction des invendus, information environnementale ;
  - **règlement européen ESPR** : pas d'allégations trompeuses ;
  - en plus pour le savon : **règlement cosmétique 1223/2009** (liste INCI).

## 2 bis. Notre modèle : une plateforme de petits fabricants (à connaître par cœur)

EcoBrand **ne fabrique pas de savon**. C'est une plateforme installée à Gerland (bureau, hub de stockage et showroom) qui vend les savons de **6 petits fabricants indépendants** en France. Elle vérifie et publie leurs données, encaisse les paiements, regroupe les savons dans le hub et livre (vélo cargo à Lyon, relais ou domicile ailleurs). Elle garde **25 %** du prix, le fabricant garde **75 %**. Elle collecte aussi le marc des cafés lyonnais pour le fabricant du Coffee Soap.

Histoire : en 2025, on fabriquait nous-mêmes (modèle **pipeline**) ; en mars 2026, on arrête de fabriquer et 6 fabricants rejoignent la plateforme.

| Savon | Fabricant (fictif) | Lieu | CO₂ transport / savon | Plus gros poste |
|---|---|---|---|---|
| Coffee | Atelier Marc & Mousse | Lyon (Croix-Rousse) | 0.9 g | huile de tournesol, Drôme → Lyon, 110 km |
| Olive Oil | Le Moulin Savonnier | Nyons (Drôme) | 2.7 g | savon fini, Nyons → Lyon, 190 km |
| Aloe Vera | Atelier du Diois | Die (Drôme) | 4.6 g | savon fini, Die → Lyon, 160 km (aloe d'Espagne : 1.98 g) |
| Lavender | Ferme Lavande Bleue | Valensole (Provence) | 4.8 g | savon fini, Valensole → Lyon, 330 km |
| Matcha | Savonnerie Calanque | Marseille (comme sur la photo) | 5.2 g | savon fini, Marseille → Lyon, 315 km (matcha par bateau : 0.26 g) |
| Rose | Savonnerie Pétale | Grasse | 6.9 g | savon fini, Grasse → Lyon, 470 km |

Le CO₂ compte : ingrédients → fabricant, puis savon fini (120 g avec l'emballage) → hub de Lyon. Calcul : g de CO₂ = grammes × km × facteur / 1000. Exemple : 120 × 470 × 0.12 / 1000 = 6.77 g.

## 3. Les concepts du cours et où ils sont dans le site

| Cours | Concept | Où |
|---|---|---|
| S1 Intro to IS | Input → Processing → Output → Feedback ; les 6 composants d'un IS | calculateur ; employee.html |
| S2 Design of the Web | partir des besoins de l'utilisateur, « least expert user », règle des 3 clics, client/serveur | navigation, formulaires, mentions « demo » |
| S3 Digital Ecosystems | « technology intermediary connecting multiple independent actors », supply side / platform / demand side, network effects, pipeline → platform, create/capture/deliver value | partners.html, about.html |
| S4 Data | données → information, données personnelles, base relationnelle (clés primaires et étrangères) | calculateur, privacy.html, modèle de données dans employee.html |
| S5 IS in Organizations | supply chain Supplier → Manufacturer → Distributor → Retailer → Customer ; pyramide TPS / MIS ; CRM | profils supply chain, employee.html, feedback |
| S7 Ethics & Security | 5 approches éthiques ; 5 dimensions ; RGPD et consentement ; cookies et web bugs ; triade CIA ; phishing | ethics.html, privacy.html, regpay.html, login.html |
| S8 Intro to AI | expert system = règles if/else ; chatbot ; humans in the loop ; biais ; emploi (Klarna) ; k-means | EcoBot, quiz, charte IA dans ethics.html |

## 4. Les règles de code des guides (à respecter si on modifie le site)

- **Fichiers et en-tête** :
  - un seul `style.css` et un seul `myscripts.js`, liés dans le `<head>` (`defer` pour le JS) ;
  - commentaires partout ;
  - une source en commentaire pour tout ce qui ne vient pas du cours.
- **JS** :
  - `function nom() { }`, variables `const` / `let`, noms en camelCase ;
  - `document.getElementById("id").value`, `Number()`, `isNaN()`, `.trim()`, `if / else if / else`, `toFixed(2)` ;
  - affichage avec `.innerHTML`, `.style.color` et `.classList` ;
  - événements dans le HTML uniquement : `onclick="f()"` ou `onsubmit="return f()"`, et la fonction se termine par `return false;`.
- **CSS vu en cours** :
  - sélecteurs élément / classe / id, pseudo-classes `:link :visited :hover :active` ;
  - box model, `border-radius`, `float`/`clear`, flexbox, `position` (fixed, relative, absolute) ;
  - `transition-duration`, tableaux (`colspan`, `rowspan`, `border-collapse`).
- **Polices** : uniquement des polices web-safe (Georgia, Arial), pas de Google Fonts.
