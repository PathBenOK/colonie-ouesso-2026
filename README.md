# Colonie Diocésaine de Vacances — Diocèse de Ouesso

Site web d'inscription en ligne à la **Colonie Diocésaine de Vacances 2026**, organisée par le Diocèse de Ouesso (Sangha, République du Congo), pour les enfants de **6 à 16 ans**.

🔗 **Site en ligne :** _(à compléter une fois publié — voir section Publication ci-dessous)_

## ✨ Fonctionnalités

- Présentation de la colonie avec identité visuelle du diocèse (bleu marine / or liturgique, police Garamond)
- Compte à rebours en temps réel jusqu'à la date limite d'inscription
- Fermeture automatique du formulaire après le délai
- Formulaire d'inscription complet :
  - Enfant (nom, prénom, date de naissance, âge calculé et validé entre 6 et 16 ans)
  - Parent / tuteur (nom, téléphone, paroisse d'origine)
  - Informations médicales et contact d'urgence
- Récapitulatif du droit de participation (10 000 FCFA)
- Liste des inscrits consultable, avec export CSV et impression
- Site responsive (mobile, tablette, ordinateur)

## 📁 Structure du projet

```
.
├── index.html              → Page principale du site
├── css/
│   └── style.css           → Feuille de style
├── js/
│   └── script.js           → Logique (compte à rebours, formulaire, liste)
├── images/
│   └── logo-diocese-ouesso.jpg
└── README.md
```

## ⚙️ Configuration

Pour adapter le site à une nouvelle édition de la colonie, deux réglages se trouvent en haut du fichier `js/script.js` :

```js
const DATE_LIMITE = new Date("2026-07-05T23:59:59"); // date et heure limites d'inscription
const MONTANT = 10000;                                 // droit de participation en FCFA
```

Les textes de présentation, les dates affichées et les badges se modifient directement dans `index.html`.

## ⚠️ Important — stockage des données

Les inscriptions sont actuellement stockées **en mémoire dans le navigateur** (variable JavaScript). Cela signifie que :
- la liste des inscrits est **perdue** si la page est rechargée ou fermée ;
- chaque visiteur voit sa **propre** liste, les inscriptions ne sont pas partagées entre utilisateurs ;
- ce site **n'envoie aucune donnée à un serveur**.

Cette version convient pour une démonstration ou un usage local encadré (ex. une seule personne saisissant les inscriptions sur un poste dédié, avec export CSV régulier). **Pour une utilisation réelle multi-utilisateurs**, il faudra brancher le formulaire à un service de stockage (ex. Google Sheets, Airtable, une base de données avec un petit serveur, ou un formulaire tiers comme Google Forms) afin que les inscriptions de tous les visiteurs soient centralisées en un seul endroit.

## 🚀 Publication sur GitHub Pages

1. Créer un nouveau dépôt sur GitHub (par exemple `colonie-ouesso`)
2. Mettre en ligne tous les fichiers de ce dossier à la racine du dépôt
3. Dans le dépôt GitHub : **Settings → Pages**
4. Sous « Build and deployment », choisir **Source : Deploy from a branch**
5. Choisir la branche `main` et le dossier `/ (root)`, puis **Save**
6. Le site sera disponible après quelques minutes à l'adresse :
   `https://<votre-nom-utilisateur>.github.io/colonie-ouesso/`

## 📝 Licence

Ce site a été développé pour le Diocèse de Ouesso. Tous droits réservés au Diocèse de Ouesso pour le contenu, les textes et le logo.
