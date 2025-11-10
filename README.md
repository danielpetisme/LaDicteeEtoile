# ⭐ La Dictée Étoile

Une application mobile éducative React Native pour aider les enfants à pratiquer l'orthographe à travers des dictées interactives.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

---

## ✨ Fonctionnalités

- 🎤 **Dictées audio** avec progression visuelle
- 📝 **Gestion de listes de mots** par les parents
- ⭐ **Barre de progression** motivante avec étoiles
- ✅ **Correction détaillée** avec feedback
- 🎨 **Design cohérent** et accessible
- 📱 **Support iOS, Android et Web**

---

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm ou yarn
- Expo CLI (installé automatiquement)

### Installation

```bash
# Cloner le projet
cd LaDicteeEtoile

# Installer les dépendances
npm install

# Lancer l'application
npm start
```

Puis choisissez votre plateforme :

- Appuyez sur `a` pour Android
- Appuyez sur `i` pour iOS
- Appuyez sur `w` pour Web

---

## Screens

### 1. HomeScreen

- Child-friendly welcome screen
- Displays "Bienvenue, Alex ⭐" greeting
- Large "Commencer une Dictée 🚀" button to start
- Settings gear icon (⚙️) for parent access to word list management
- **Colors**: Background #F9F9F9, Primary button #4A90E2, Settings button #FFFFFF

### 2. DictationSetupScreen

- Configure dictation settings (word count selection)
- Interactive increment/decrement buttons with large number display (64px)
- Visual range slider (5-20 words) with yellow progress indicator
- "Lancer 🚀" button to start dictation
- **Colors**: Background #F9F9F9, Primary button #4A90E2, Range slider #F8E71C, Control buttons #FFFFFF

---

## 📚 Documentation

La documentation complète est disponible dans le projet :

- 📖 **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Documentation complète du projet
- 🎨 **[COLOR_SCHEME.md](./COLOR_SCHEME.md)** - Schéma de couleurs détaillé
- 🧭 **[NAVIGATION.md](./NAVIGATION.md)** - Structure de navigation
- 📱 **[src/screens/README.md](./src/screens/README.md)** - Documentation des écrans

### Écrans Disponibles

| Écran                 | Statut | Description                    |
| --------------------- | ------ | ------------------------------ |
| HomeScreen            | ✅     | Écran d'accueil et navigation  |
| DictationScreen       | ✅     | Dictée active avec progression |
| DictationSetupScreen  | 🟡     | Configuration de la dictée     |
| CorrectionScreen      | 🟡     | Résultats et correction        |
| WordListManagerScreen | ✅     | Gestion des listes (parent)    |

---

## 🏗️ Architecture

```
LaDicteeEtoile/
├── src/
│   ├── constants/       # Constantes (couleurs, etc.)
│   ├── navigation/      # Configuration React Navigation
│   └── screens/         # Écrans de l'application
├── App.tsx             # Point d'entrée
└── package.json        # Dépendances
```

### Stack Technique

- **Framework :** React Native (Expo)
- **Langage :** TypeScript
- **Navigation :** React Navigation (Native Stack)
- **Style :** StyleSheet natif
- **Plateforme :** iOS, Android, Web

---

## 🔧 Scripts Disponibles

```bash
# Développement
npm start              # Démarrer Expo
npm run android        # Lancer sur Android
npm run ios           # Lancer sur iOS
npm run web           # Lancer sur Web

# Qualité
npm run lint          # Linter le code
npm run type-check    # Vérifier les types TypeScript
```

---

## 🎯 Roadmap

### ✅ Phase 1 : Foundation (Complété)

- [x] Setup du projet React Native/Expo
- [x] Configuration de la navigation
- [x] Création des écrans de base
- [x] Schéma de couleurs unifié
- [x] Documentation complète

### 🚧 Phase 2 : Fonctionnalités Core (En cours)

- [x] Écran de dictée avec progression
- [x] Écran de gestion des listes
- [ ] Synthèse vocale (Text-to-Speech)
- [ ] Configuration avancée de la dictée
- [ ] Correction avec score détaillé

### 📅 Phase 3 : Persistance

- [ ] Sauvegarde locale (AsyncStorage)
- [ ] Gestion des listes de mots
- [ ] Historique des dictées
- [ ] Sauvegarde des résultats

### 📅 Phase 4 : UX Améliorée

- [ ] Animations fluides
- [ ] Sons d'encouragement
- [ ] Système de badges
- [ ] Mode sombre

### 📅 Phase 5 : Features Avancées

- [ ] Suivi des progrès
- [ ] Statistiques détaillées
- [ ] Profils multiples
- [ ] Export des résultats

---

## 🤝 Contribution

Les contributions sont les bienvenues !

### Workflow

1. Lire la [documentation](./DOCUMENTATION.md)
2. Créer une branche pour votre fonctionnalité
3. Utiliser les [constantes de couleurs](./src/constants/colors.ts)
4. Documenter vos changements
5. Soumettre une pull request

### Conventions

- ✅ Utiliser TypeScript
- ✅ Suivre le schéma de couleurs
- ✅ Documenter les nouveaux composants
- ✅ Tester sur iOS et Android

---

## 📄 License

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

---

## 🙏 Remerciements

- Design inspiré par Stitch (interface HTML/Tailwind)
- Icônes : emojis natifs
- Framework : React Native & Expo

---

## 📞 Contact & Support

- 📧 Email : (à définir)
- 📖 Documentation : [DOCUMENTATION.md](./DOCUMENTATION.md)
- 🐛 Issues : (à définir)

---

<div align="center">

**Fait avec ❤️ pour l'apprentissage de l'orthographe**

⭐ Si ce projet vous aide, n'hésitez pas à lui donner une étoile !

</div>
