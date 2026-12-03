# Spec — Phase 7 : Contenus, outils & acquisition

## Besoin
Doter Maximerit de canaux d'acquisition B2B : outils gratuits (leads + trafic + data) et
infrastructure éditoriale (blog/guides/études) pour la topical authority.

## Découpage
- **7a — 4 outils d'acquisition** (cette livraison) : moteur de calcul pur + pages + capture lead.
- **7b — Infrastructure éditoriale** (à suivre) : collections `Articles`/`Resources`, listing/détail blog, maillage.

## Critères d'acceptation — 7a
1. Moteur pur `src/lib/tools.ts` : `salaryBenchmark` — résultats **indicatifs** avec **méthodologie explicite** (cahier §12). ✅
2. Validation des entrées (erreurs typées) ; cas limites gérés. ✅
3. 4 pages `/ressources/outils/<slug>/` (SSG) avec calculateur interactif (client). ✅
4. Chaque outil relié à un **formulaire lead** (`/submit-lead`, `source=tool:<slug>`) — canal d'acquisition. ✅
5. Outil inconnu → 404. ✅
6. Tests : unit (calculs exacts + validation + cas limites). ✅ + smoke runtime.

## Détail des outils
- **Benchmark salaire** : en XOF, par métier Mining × coefficient pays × ancienneté ; ancré sur Paylab (géologue SN), autres métiers en extrapolation signalée, fiabilité affichée, contexte SMIG.

## Tests
- Unit : `src/__tests__/tools.test.ts` (8) — valeurs exactes + rejets.
- Smoke runtime : 4 pages 200, 404 sur slug inconnu, calculateur + CTA lead présents.
- Lead : réutilise le chemin `/submit-lead` déjà testé (Phase 4a).

## Critères d'acceptation — 7b (éditorial)
7. Collections `Articles` (blog : catégorie, auteur, contenu, SEO, statut, maillage `related`) et `Resources` (guides/études/baromètres, `gated`). ✅
8. Blog : listing `/ressources/blog/` + détail `/ressources/blog/<slug>/` (publiés uniquement, 404 sinon), metadata/canonical, bloc « À lire aussi » (maillage). ✅
9. Ressources : listing `/ressources/<type>/` (guides|etudes|barometres) + détail `/ressources/<type>/<slug>/` ; **contenu `gated` remplacé par un formulaire lead** (`source=resource:<slug>`). ✅
10. Type inconnu → 404. ✅
11. Tests : intégration (publié vs brouillon, flag gated). ✅

## Tests (7b)
- Intégration : `src/__tests__/editorial.int.test.ts` (2).

## Réserves
- Tracking `use_tool` / `download_guide` / `submit_lead` : Phase 8 (`source` déjà porté).
- Valeurs des barèmes = hypothèses indicatives, à calibrer avec les données propriétaires (baromètre) — cf. stratégie §13.
- Rendu `content` en texte (paragraphes) ; rich text lexical → amélioration ultérieure.
