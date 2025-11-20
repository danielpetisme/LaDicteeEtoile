import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../styles/theme';
import { FontFamily } from '../constants/typography';

type Props = {
  visible: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const ConfirmDialog: React.FC<Props> = ({
  visible,
  title = 'Confirmer',
  message,
  confirmText = 'Supprimer',
  cancelText = 'Annuler',
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttonContainerStacked}>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={onCancel}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>{cancelText}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={onConfirm}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 16,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    backgroundColor: Colors.white,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.text,
  },
  message: {
    marginTop: 8,
    fontSize: 16,
    fontFamily: FontFamily.regular,
    color: 'rgba(79, 79, 79, 0.8)',
    lineHeight: 24,
  },
  buttonContainerStacked: {
    marginTop: 24,
    flexDirection: 'column',
    gap: 12,
  },
  primaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
  },
  primaryButtonText: {
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.white,
    fontSize: 16,
  },
  secondaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 14,
  },
  secondaryButtonText: {
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.text,
    fontSize: 16,
  },
});

export default ConfirmDialog;
