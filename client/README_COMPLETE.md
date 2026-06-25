# Tunisia Explorers - Complete Tourism Website

Un site web de tourisme complet et professionnel dédié à la découverte de la Tunisie.

## 🌍 Caractéristiques principales

### Pages disponibles
- **Home** - Page d'accueil avec hero section, destinations populaires, services, statistiques et témoignages
- **Destinations** - Catalogue complet des destinations tunisiennes avec filtres (plage, culturel, aventure)
- **Hotels** - Recherche et filtrage d'hôtels par prix (budget, mid-range, luxury)
- **Tours** - Packages de circuits organisés avec descriptions détaillées
- **Blog** - Articles de voyage avec filtrage par catégorie
- **Reservation** - Système de réservation multi-étapes (Trip details, Accommodation, Confirmation)
- **Authentication** - Pages Login et Register professionnelles

### Design & UI/UX
- **Design moderne** avec palette de couleurs tunisienne (Or #e6b632, Noir #111111)
- **Responsive** - Entièrement optimisé mobile, tablette et desktop
- **Animations fluides** - Transitions et interactions fluides
- **Navigation intuitive** - Menu principal, sous-menus et navigation mobile
- **Accessibilité** - Interfaces accessibles avec icônes Font Awesome

## 🚀 Installation & Démarrage

### Prérequis
- Node.js (v14+)
- npm ou yarn
- React Router v6
- Tailwind CSS
- Redux (pour la gestion d'état)

### Installation

```bash
# Allez dans le dossier client
cd client

# Installez les dépendances
npm install

# Démarrez le serveur de développement
npm start
```

L'application s'ouvrira sur `http://localhost:3000`

### Build pour la production

```bash
npm run build
```

## 📁 Structure du projet

```
client/src/
├── components/
│   ├── TopBar.js           # Barre supérieure avec réseaux sociaux
│   ├── Navbar.js           # Navigation principale
│   ├── Footer.js           # Footer avec liens et info
│   ├── Home.js             # Page d'accueil
│   ├── Destinations.js     # Catalogue destinations
│   ├── Hotels.js           # Catalogue hôtels
│   ├── Trip.js             # Tours & circuits
│   ├── Blog.js             # Blog articles
│   ├── Reservation.js      # Système de réservation
│   ├── Login.js            # Page connexion
│   ├── Register.js         # Page inscription
│   ├── SearchBar.js        # Barre de recherche
│   └── NotFound.js         # Page 404
├── js/
│   ├── store.js            # Redux store
│   └── userslice.js        # Redux user slice
├── App.js                  # Routes principales
├── App.css                 # Styles globaux
├── index.js                # Point d'entrée
└── index.css               # Imports Tailwind

```

## 🎨 Palette de couleurs

- **Or primaire**: #e6b632
- **Or secondaire**: #d4a425
- **Noir**: #111111
- **Gris clair**: #fcfcfc
- **Gris moyen**: #333333
- **Gris clair**: #e0e0e0

## 🛠️ Technologies utilisées

- **React** - Framework UI
- **React Router v6** - Navigation
- **Redux Toolkit** - Gestion d'état
- **Tailwind CSS** - Styling
- **Axios** - HTTP requests
- **Font Awesome** - Icons
- **Google Fonts** - Polices (Caveat, Playfair Display)

## 📱 Responsive Design

Le site est optimisé pour:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔐 Authentification

- Login avec email/mot de passe
- Inscription avec validation
- Intégration Redux pour la gestion de session
- Pages protégées pour les réservations

## 📊 Pages et Contenus

### Home
- Hero section avec recherche intégrée
- 3 destinations populaires
- 6 services différents
- Statistiques clés
- 3 témoignages de clients
- Call-to-action pour réservations

### Destinations
- 9 destinations complètes
- 3 filtres: Plage, Culturel, Aventure
- Ratings et nombre d'avis
- Description détaillée

### Hotels
- 9 hôtels variés
- Filtres par prix
- Amenities listées
- Ratings 5-étoiles
- Bouton de réservation

### Tours
- 9 packages disponibles
- 4 catégories (Beach, Cultural, Adventure)
- Durée et prix
- Highlights de chaque tour
- Détails et descriptions

### Blog
- 9 articles de blog
- Filtres par catégorie
- Métadonnées (auteur, date)
- Newsletter signup

## 🔄 Routes disponibles

```
/                 - Home page
/destinations     - Destinations listing
/hotels           - Hotels listing
/tours            - Tours listing
/blog             - Blog posts
/reservation      - Booking system
/login            - Sign in
/register         - Sign up
/shop             - Shop (à venir)
*                 - 404 Not Found
```

## ⚡ Performance

- Optimisation des images avec lazy loading
- CSS optimisé avec Tailwind
- Animations GPU-accélérées
- Navigation fluide avec transitions
- Responsive mobile-first

## 🎯 Fonctionnalités future

- [ ] Payment integration (Stripe/PayPal)
- [ ] User profile & bookings
- [ ] Real-time availability
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Reviews & ratings
- [ ] Multi-language support
- [ ] Dark mode

## 📞 Contact & Support

Pour les questions ou suggestions, contactez:
- Email: info@tunisiaexplorers.tn
- Tél: +216 71 XXX XXX
- Site: www.tunisiaexplorers.tn

## 📄 License

Tous droits réservés © 2024 Tunisia Explorers

---

**Note**: Ce projet utilise des images de démonstration de Unsplash. Remplacez-les par vos propres images pour production.
