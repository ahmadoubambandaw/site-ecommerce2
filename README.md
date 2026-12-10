# TS Hair — site e-commerce (Next.js)

Boutique en ligne : coiffure, perruques, soins et accessoires cheveux.

## Demarrage

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000

## Structure

```
src/
  app/            pages (accueil, categorie, produit, panier, commande, promotions, compte, contact, paiement)
  components/     Header, ThemeSwitch, CountdownBar, ProductCard, ProductGrid, CartProvider, AddToCart, Icon
  data/           catalogue produits
  lib/            formatage prix / remises, themes de couleurs
public/
  products/       visuels produits (jpg)
```

## Themes de couleurs

Deux themes sont disponibles : **orange** (par defaut) et **violet**. Le bouton
situe dans l'en-tete change la couleur de tout le site ; le choix est memorise
dans le navigateur du visiteur.

- Themes : `src/lib/themes.ts`
- Variables CSS : `src/app/globals.css`
- Bouton : `src/components/ThemeSwitch.tsx`

## Visuels produits

Les photos vivent dans `public/products/` et portent le nom du produit :

```
public/products/comb-set.jpg
public/products/mousse.jpg
public/products/lace-glue.jpg
public/products/melting-spray.jpg
public/products/edge-control.jpg
public/products/bonnet.jpg
public/products/argan-oil.jpg
public/products/hot-comb.jpg
public/products/pillowcase.jpg
```

Pour remplacer une photo, ecrasez simplement le fichier du meme nom. Les
produits `kinky-curly-bundle` et `10a-straight-bundle` utilisent aussi un
fichier de ce dossier.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil : bandeau promo compte a rebours, hero, grille produits |
| `/categorie/[slug]` | Liste par categorie |
| `/produit/[slug]` | Fiche produit |
| `/panier` | Panier |
| `/commande` | Tunnel : coordonnees, zone de livraison, paiement selon la zone |
| `/paiement` | Moyens de paiement presentes |
| `/promotions` | Offres du jour |
| `/compte` | Connexion client |
| `/contact` | Formulaire de contact |

## Paiement

Le tunnel adapte les moyens proposes a la zone de livraison :

- livraison au Senegal : Wave, Orange Money, paiement a la livraison
- livraison a l'etranger : carte bancaire, PayPal
- livraison par un proche au Senegal pour un client a l'etranger

**Aucun paiement n'est encore encaisse.** Pour encaisser, il faut ouvrir un
compte marchand (Stripe, PayDunya, CinetPay...) puis brancher son API.

## Prochaines etapes

- Base de donnees pour le catalogue et les commandes (Supabase)
- Branchement du prestataire de paiement
- Authentification client
- Deploiement Vercel
