# Thème Shopify Patouché

Thème de la boutique Patouché, basé sur Dawn (Shopify). La branche `patouche` est reliée à la boutique, et `main` garde Dawn d'origine.

## La marque
- **Patouché, « La beauté intouchable »** : des patchs anti-boutons pour peaux noires et métissées, nés en Martinique et vendus en France.
- **La gamme JOUR** est invisible et teintée, en 4 teintes : Transparent, Caramel `#C68B59`, Cacao `#8D5524` et Ébène `#4A2C1D`. Une planche fait 59 × 87,5 mm et contient 18 patchs : 6 de 8 mm, 6 de 10 mm et 6 de 12 mm.
- **La gamme NUIT « Mots doux »** contient 18 patchs de 15 mm, sur une planche de 70 × 100 mm. Les patchs portent des mots en créole martiniquais : PA TOUCHÉ !, LAGÉ'Y, PA PÉTÉ'Y !, TJENBÉ RÈD, I KÉ PASÉ, DOUDOU, BÈL FANM, LAPO'W BÈL.
- **Les prix** :

  | Offre | Prix | Contenu |
  |---|---|---|
  | Pochette | 16,90 € | 1 pochette |
  | Duo | 26,90 € | Tu économises 6,90 € |
  | Kit 3 mois | 39,90 € | 2 JOUR + 1 NUIT, −10,80 €. Offre phare, cochée par défaut |
  | Kit 6 mois | 64,90 € | Composition à confirmer |

- **La livraison** est offerte dès 30 €. Dès 39,90 €, des stickers Ti Bouton sont offerts (à confirmer).
- **La mascotte s'appelle Ti Bouton.** Ses images sont dans `assets/ti-bouton-*.png`, avec les humeurs cute, love, chill, strong, queen, sleep, scared et angry.
- **Le logo** est dans `assets/patouche-logo.png`, avec une version crème dans `patouche-logo-creme.png`.
- **Les couleurs** :

  | Nom | Code |
  |---|---|
  | Navy | `#1B1F4B` |
  | Crème | `#FFF6E8` |
  | Rose | `#FFB4C2` |
  | Rose texte | `#D9577A` |
  | Or | `#FFD166` |

  La police est Poppins.
- **Le ton** : on tutoie toujours. Le ton est doux, mignon, jamais clinquant. Pas d'or brillant, pas de halos, pas de confettis.

## Règles
- **Le créole** est uniquement du créole martiniquais vérifié, jamais un mélange avec le français. On écrit « Kouté Manman : pa touché ».
- **Les promesses** : le patch protège et aide à ne pas toucher. Il ne « soigne » pas l'acné.
- **Pas de faux avis ni de fausse urgence**, et une date de livraison qu'on tient.
- **Le téléphone d'abord** : la cliente achète surtout depuis son téléphone, et chaque effet doit rester léger.
- **Les réglages** que Naki change elle-même passent par les paramètres du thème : groupe « Patouché » dans `config/settings_schema.json`.
- **Le code propre à Patouché** est rangé dans des snippets et des sections préfixés `patouche-`, et son CSS commence par `ptc-`.

## Fait
- Couleurs, police, arrondis, logo, favicon, barre d'annonce et panier tiroir.
- Boutique (Idée C) : cartes blanches, kits en rose, NUIT en navy, badges, 4 filtres (snippet `patouche-filtres`), kits en premier, bouton « prix • Ajouter » (ajout rapide Dawn).
- Panier : suggestion NUIT/JOUR (`patouche-suggestion`), cadeau Mot doux en attributs (`patouche-cadeau`, JS `patouche-panier.js`), panier vide « Ti Bouton s'ennuie ».
- Fiche produit : Duo vers Kit 3 mois, « Tes questions » (`patouche-questions`), mode d'emploi en cartes (`patouche-etapes`), NUIT en mode nuit + mots doux traduits (`patouche-motsdoux`), Ti Bouton réagit à la teinte (`patouche-teinte-reaction`).
- Pages : modèles page.trouve-ta-teinte (quiz `patouche-quiz` + teintes), page.notre-histoire, page.faq, page.contact. 404 navy.
- Contrôle : `@shopify/theme-check-node` doit rester sans erreur.
- Barre de livraison offerte avec Ti Bouton, dans le snippet `patouche-free-shipping`, affichée dans le panier tiroir.

## À faire (cahier des charges « Site waouh »)

1. **Fiche produit**
   - 4 pastilles de teinte qui changent la photo.
   - Packs avec l'économie affichée, le Kit 3 mois coché par défaut.
   - Bouton « Ajouter au panier » collé en bas sur téléphone.
   - Vraie date de livraison.
   - Vidéo de 6 secondes en lecture automatique.
2. **Photo à toucher** : des points sur la planche expliquent les tailles 8, 10 et 12 mm.
3. **Sous le bouton d'achat** : « Ce qu'il y a dedans » et des questions qui s'ouvrent au toucher.
4. **Mode d'emploi** en 4 étapes.
5. **Avant / après** avec une ligne qu'on fait glisser, une version par teinte.
6. **Envol de Ti Bouton** jusqu'au panier quand on ajoute un produit.
7. **Cadeau avec un Mot doux** : case « C'est un cadeau », choix du mot (DOUDOU, LAPO'W BÈL, BÈL FANM, TJENBÉ RÈD), un mot de 150 caractères maximum, prix cachés. Tout est envoyé en attributs de commande.
8. **Panier vide et page introuvable** avec Ti Bouton.
9. **Suggestion dans le panier** : proposer la NUIT si le panier ne contient que du JOUR, et inversement.
10. **Boutique** : 4 filtres (Tout, Pour le jour, Pour la nuit, Les kits), photos qui défilent, ajout rapide.
