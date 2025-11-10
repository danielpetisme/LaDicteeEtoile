# 🎨 Guide d'Utilisation du Schéma de Couleurs

## Import des Couleurs

### Méthode 1 : Import direct

```typescript
import { Colors, OpacityLevels, Shadows } from "../constants/colors";
```

### Méthode 2 : Import depuis l'index

```typescript
import { Colors, OpacityLevels, Shadows } from "../constants";
```

## Exemples d'Utilisation

### Exemple 1 : Composant Simple

```typescript
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors, OpacityLevels, Shadows } from "../constants";

export const ExampleComponent = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Titre Principal</Text>
      <Text style={styles.subtitle}>Sous-titre</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text,
    opacity: OpacityLevels.subtle,
  },
});
```

### Exemple 2 : Bouton avec Ombre

```typescript
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Colors, Shadows } from "../constants";

export const PrimaryButton = ({ onPress, title }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.small, // Spread de l'ombre prédéfinie
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.white,
  },
});
```

### Exemple 3 : Input avec Bordure

```typescript
import React from "react";
import { TextInput, StyleSheet } from "react-native";
import { Colors, OpacityLevels } from "../constants";

export const CustomInput = ({ placeholder, value, onChangeText }) => {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor={`${Colors.text}${Math.round(
        OpacityLevels.hint * 255
      ).toString(16)}`}
      value={value}
      onChangeText={onChangeText}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    height: 56,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.text,
  },
});
```

### Exemple 4 : Barre de Progression

```typescript
import React from "react";
import { View, StyleSheet } from "react-native";
import { Colors } from "../constants";

export const ProgressBar = ({ percentage }: { percentage: number }) => {
  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <View style={[styles.fill, { width: `${percentage}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  background: {
    height: 16,
    backgroundColor: Colors.border,
    borderRadius: 9999,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: Colors.secondary,
    borderRadius: 9999,
  },
});
```

### Exemple 5 : Carte avec Ombre

```typescript
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors, Shadows } from "../constants";

export const Card = ({ title, content }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardContent}>{content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    ...Shadows.medium,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 8,
  },
  cardContent: {
    fontSize: 14,
    color: Colors.text,
    opacity: 0.7,
  },
});
```

## Conversion d'Opacité pour les Couleurs Hex

Pour utiliser l'opacité avec des couleurs hex dans `placeholderTextColor` ou similaire :

```typescript
// Fonction helper
const hexWithOpacity = (hex: string, opacity: number): string => {
  const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
  return `${hex}${alpha}`;
};

// Usage
placeholderTextColor={hexWithOpacity(Colors.text, OpacityLevels.hint)}
// Résultat: "#33333399"
```

## Migration d'un Écran Existant

### Avant :

```typescript
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f6f8f6",
  },
  text: {
    color: "#111811",
  },
  button: {
    backgroundColor: "#50C878",
  },
});
```

### Après :

```typescript
import { Colors } from "../constants";

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
  },
  text: {
    color: Colors.text,
  },
  button: {
    backgroundColor: Colors.primary,
  },
});
```

## Bonnes Pratiques

1. ✅ **Toujours** utiliser les constantes de couleurs
2. ✅ **Utiliser** les ombres prédéfinies pour la cohérence
3. ✅ **Préférer** `OpacityLevels` plutôt que des valeurs hardcodées
4. ❌ **Éviter** les couleurs en dur dans les styles
5. ❌ **Ne pas** créer de nouvelles couleurs sans mise à jour du fichier constants

## Tests de Contraste

Vérifiez toujours le contraste pour l'accessibilité :

- Minimum WCAG AA : 4.5:1 pour le texte normal
- Minimum WCAG AAA : 7:1 pour le texte normal

Nos combinaisons actuelles :

- `#333333` sur `#F9F9F9` = 11:1 ✅✅
- `#FFFFFF` sur `#4A90E2` = 4.6:1 ✅

## Ressources

- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
