# robto.md — Journal du site « Les recettes de Mr Badji / AKPAVI Sexy »

## 1. Résumé des modifications
1. **Site vitrine initial** : charte rouge / noir / blanc, logo, en-tête, accueil, spécialités, adresses, pied de page, contact +228 90 34 19 98 (appel + WhatsApp).
2. **Agoè ouvert** : les deux points de vente affichés « Ouvert », mêmes horaires (tous les jours, du soir jusqu'à tard).
3. **Avis clients** : deux bandes défilantes infinies, prénoms togolais + français, étoiles, quartier. Mention « démonstration » retirée.
4. **Vraies photos + vidéo** : 3 photos de poisson réelles, vidéo de la braise en fond de l'accueil.
5. **Médaillon logo** dans l'accueil (cercle blanc, anneau rouge).
6. **Section Menu** : affiche officielle mise en avant, accompagnements (Akpan offert), repères d'adresses (Bulle de l'Évasion, bar Le Jardin).
7. **Mobile** : barre fixe en bas (Commander WhatsApp + Appel), affiche agrandissable, gros boutons.
8. **Section Le chef** : photos de Mr Badji en action.
9. **Cartes Google Maps** pour les deux restaurants.
10. **TikTok** @mr_badji : section « Actualités », icône en-tête et pied de page.

## 2. Fichiers à éditer dans VS Code
| Fichier | Rôle |
|---|---|
| `src/routes/index.tsx` | Toute la page : textes, sections, avis, menu, chef, TikTok |
| `src/lib/locations.ts` | Points de vente : noms, repères, horaires, position Google Maps |
| `src/routes/__root.tsx` | Titre de l'onglet, polices, description SEO |
| `src/styles.css` | Couleurs de la charte et animations (bandes d'avis) |
| `src/assets/` | Photos, logo, vidéo, affiche |
| `public/favicon.png` | Icône de l'onglet |

## 3. Instructions pratiques
### Lancer le site en local
```bash
bun install
bun run dev
```
Puis ouvrir http://localhost:8080

### Mettre la vraie position Google Maps
1. Ouvrir Google Maps, appui long (ou clic droit) sur le restaurant.
2. Copier les coordonnées (ex. `6.174321, 1.218765`).
3. Dans `src/lib/locations.ts`, remplacer la valeur `mapsQuery` du restaurant par ces coordonnées.

### Changer le numéro de téléphone / WhatsApp
Rechercher `22890341998` et `90 34 19 98` dans `src/routes/index.tsx` (Ctrl+Shift+F) et remplacer partout.

### Modifier un avis client
Dans `src/routes/index.tsx`, chercher le tableau des avis (prénom, quartier, commentaire) et modifier ou ajouter une ligne.

### Ajouter un point de vente
Copier un bloc existant dans le tableau `locations` de `src/lib/locations.ts` et changer `id`, `name`, `landmark`, `hours`, `mapsQuery`, `waMsg`.

## 4. Ce qu'il reste à faire
- Remplacer la photo Spago national (encore une image générée).
- Coller les vraies coordonnées Google Maps.
- Ajouter prix / livraison si souhaité.
- Remplacer les avis fictifs par de vrais avis.
- Publier le site et acheter le domaine (ex. akpavisexy.com).
