import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SendMessageResponse } from "../../../api/domain/chat/chat.types";
import { ThemedView } from "../../../components/ThemedView/ThemedView";
import { useSendImageMessage } from "../../../hooks/useSendImageMessage";
import { setAddEvent, setMessageInput } from "../../../redux/chat";
import { getMessageInput } from "../../../redux/chat/chat.selector";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import CameraModal from "./CameraModal";
import Send from "./Send";

function Footer() {
  const insets = useSafeAreaInsets();

  const dispatch = useAppDispatch();

  const message = useAppSelector(getMessageInput);

  const [actionSheetVisible, setActionSheetVisible] = useState(false);
  const [cameraVisible, setCameraVisible] = useState(false);
  const { mutate: sendImage } = useSendImageMessage();

  const onChangeText = useCallback((text: string) => {
    dispatch(setMessageInput(text));
  }, []);

  const handleSendImage = useCallback(
    (image: { uri: string; type: string; name: string }) => {
      sendImage(image, {
        onSuccess: (r: SendMessageResponse) => {
          dispatch(setAddEvent(r.data));
        },
      });
    },
    []
  );

  const openCamera = () => {
    setActionSheetVisible(false);
    setCameraVisible(true);
  };

  const ActionSheetItem = ({
    label,
    icon,
    onPress,
    disabled = false,
  }: {
    label: string;
    icon: string;
    onPress?: () => void;
    disabled?: boolean;
  }) => (
    <TouchableOpacity
      style={[styles.actionSheetItem, disabled && styles.disabledItem]}
      onPress={!disabled ? onPress : undefined}
    >
      <Ionicons
        name={icon as any}
        size={24}
        color={disabled ? "#aaa" : "#007AFF"}
      />
      <Text style={[styles.actionSheetText, disabled && styles.disabledText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ThemedView
      style={[styles.footerContainer, { paddingBottom: insets.bottom }]}
    >
      <TouchableOpacity
        onPress={() => setActionSheetVisible(true)}
        style={styles.attachmentButton}
      >
        <Ionicons name="add" size={28} color="#007AFF" />
      </TouchableOpacity>

      <TextInput
        style={styles.textInput}
        value={message}
        onChangeText={onChangeText}
        placeholder="Escribe un mensaje..."
        multiline
        numberOfLines={4}
        maxLength={1000}
        textAlignVertical="top"
        scrollEnabled={true}
      />

      <Send />

      <Modal
        visible={actionSheetVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setActionSheetVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setActionSheetVisible(false)}>
          <View style={styles.modalOverlay} />
        </TouchableWithoutFeedback>
        <View style={[styles.actionSheet, { paddingBottom: insets.bottom + 20 }]}>
          <ActionSheetItem label="Cámara" icon="camera" onPress={openCamera} />
          <ActionSheetItem
            label="Fototeca"
            icon="images"
            disabled={true}
          />
          <ActionSheetItem
            label="Archivo"
            icon="document"
            disabled={true}
          />
          <ActionSheetItem
            label="Audio"
            icon="mic"
            disabled={true}
          />
        </View>
      </Modal>

      <CameraModal
        visible={cameraVisible}
        onClose={() => setCameraVisible(false)}
        onSend={handleSendImage}
      />
    </ThemedView>
  );
}

export default React.memo(Footer);

const styles = StyleSheet.create({
  footerContainer: {
    borderTopWidth: 1,
    flexDirection: "row",
    width: "100%",
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
    borderTopColor: "#ccc",
    paddingHorizontal: 15,
    paddingVertical: 12,
    minHeight: 70,
  },
  textInput: {
    borderWidth: 1,
    flex: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
    fontSize: 16,
    lineHeight: 22,
    backgroundColor: "#fff",
    minHeight: 40,
    maxHeight: 110,
    textAlignVertical: "top",
  },
  attachmentButton: {
    padding: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  actionSheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  actionSheetItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  actionSheetText: {
    fontSize: 18,
    marginLeft: 15,
    color: "#333",
  },
  disabledItem: {
    opacity: 0.6,
  },
  disabledText: {
    color: "#aaa",
  },
});
