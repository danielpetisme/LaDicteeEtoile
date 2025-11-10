import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';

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
      <View className="flex-1 items-center justify-center bg-black/50 px-4">
        <View className="w-full max-w-md rounded-2xl bg-white p-5">
          <Text className="text-lg font-bold text-text">{title}</Text>
          <Text className="mt-2 text-base text-text/80">{message}</Text>

          <View className="mt-5 flex-row gap-3">
            <TouchableOpacity
              accessibilityRole="button"
              onPress={onCancel}
              className="flex-1 items-center justify-center rounded-full bg-gray-100 py-3"
            >
              <Text className="font-semibold text-text">{cancelText}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityRole="button"
              onPress={onConfirm}
              className="flex-1 items-center justify-center rounded-full bg-red-600 py-3"
            >
              <Text className="font-semibold text-white">{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmDialog;
