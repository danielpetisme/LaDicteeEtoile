/**
 * Palette de couleurs de l'application La Dictée Étoile
 * 
 * Ce fichier centralise toutes les couleurs utilisées dans l'application
 * pour garantir la cohérence visuelle et faciliter la maintenance.
 */

export const Colors = {
  // Couleurs principales
  background: '#F9F9F9',    // Fond des écrans (gris très clair)
  primary: '#4A90E2',       // Boutons d'action (bleu doux)
  secondary: '#F8E71C',     // Barre de progression (jaune doux)
  text: '#333333',          // Texte principal (gris foncé)
  white: '#FFFFFF',         // Surfaces, cartes (blanc pur)
  border: '#E0E0E0',        // Bordures, séparateurs (gris clair)
  
  // Couleurs système
  shadow: '#000000',        // Ombres
  error: '#E53935',         // Messages d'erreur
  success: '#43A047',       // Messages de succès
  warning: '#FB8C00',       // Avertissements
  info: '#1E88E5',          // Informations
} as const;

/**
 * Niveaux d'opacité pour les variations de texte
 */
export const OpacityLevels = {
  full: 1.0,      // Texte principal
  subtle: 0.7,    // Sous-titres, texte secondaire
  hint: 0.6,      // Instructions, placeholders
  disabled: 0.4,  // Éléments désactivés
  ghost: 0.2,     // Décorations légères
} as const;

/**
 * Couleurs sémantiques pour une utilisation contextuelle
 */
export const SemanticColors = {
  // Boutons
  buttonPrimary: Colors.primary,
  buttonPrimaryText: Colors.white,
  buttonSecondary: Colors.white,
  buttonSecondaryText: Colors.text,
  buttonDisabled: Colors.border,
  buttonDisabledText: Colors.text,
  
  // Textes
  textPrimary: Colors.text,
  textSecondary: Colors.text, // Utiliser avec OpacityLevels.subtle
  textHint: Colors.text,      // Utiliser avec OpacityLevels.hint
  textInverse: Colors.white,
  
  // Surfaces
  surfaceBackground: Colors.background,
  surfaceCard: Colors.white,
  surfaceElevated: Colors.white,
  
  // Bordures
  borderLight: Colors.border,
  borderDefault: Colors.border,
  
  // États
  stateSuccess: Colors.success,
  stateError: Colors.error,
  stateWarning: Colors.warning,
  stateInfo: Colors.info,
  
  // Progression
  progressBackground: Colors.border,
  progressFill: Colors.secondary,
} as const;

/**
 * Ombres prédéfinies pour la cohérence
 */
export const Shadows = {
  small: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

/**
 * Mode sombre (pour implémentation future)
 */
export const DarkColors = {
  background: '#121212',
  primary: '#64B5F6',
  secondary: '#FFF59D',
  text: '#E0E0E0',
  white: '#1E1E1E',
  border: '#424242',
  shadow: '#000000',
} as const;

// Type helpers pour TypeScript
export type ColorKey = keyof typeof Colors;
export type SemanticColorKey = keyof typeof SemanticColors;
export type OpacityLevel = keyof typeof OpacityLevels;
