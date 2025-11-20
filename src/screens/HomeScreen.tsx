import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { FontFamily } from '../constants/typography';
import Icon from '../components/Icon';
import Screen from '../components/Screen';
import Header from '../components/Header';
import { Button } from '../components/Buttons';
import { Colors } from '../styles/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <Screen>
      <Header
        title=""
        right={
          <TouchableOpacity onPress={() => navigation.navigate('Manager')}>
            <Icon name="settings" size={28} color={Colors.text} />
          </TouchableOpacity>
        }
      />

      <View style={styles.mainContent}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Bienvenue</Text>
          <Icon name="star" size={32} color={Colors.secondary} />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Commencer une Dictée!" onPress={() => navigation.navigate('Setup')} variant="filled" />
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  welcomeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 64,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.text,
    textAlign: 'center',
  },
  starIcon: {
    fontSize: 32,
  },
  buttonContainer: { width: '100%', maxWidth: 384, paddingHorizontal: 16 },
  bottomSpacer: {
    height: 64,
  },
});
