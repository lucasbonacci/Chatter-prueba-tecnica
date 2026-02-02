import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SendMessageResponse } from "../../../api/domain/chat/chat.types";
import { Icon } from "../../../components/Icon/Icon";
import { ThemedView } from "../../../components/ThemedView/ThemedView";
import { Color } from "../../../constants/colors";
import { useSendImageMessage } from "../../../hooks/useSendImageMessage";
import { useSendTextMessage } from "../../../hooks/useSendMessage";
import ActionSheetModal from "./ActionSheetModal";
import CameraModal from "./CameraModal";

function Footer() {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState("");

  const [actionSheetVisible, setActionSheetVisible] = useState(false);
  const [cameraVisible, setCameraVisible] = useState(false);

  const { mutate: sendImage } = useSendImageMessage();
  const { mutate: sendMessage } = useSendTextMessage();

  const hasText = (message ?? "").trim().length > 0;
  const sendIconColor = hasText ? Color.PRIMARY_500 : "#ccc";

  const onChangeText = useCallback((text: string) => {
    setMessage(text);
  }, []);

  const handleSendImage = useCallback(
    (image: { uri: string; type: string; name: string }) => {
      sendImage(image);
    },
    [sendImage]
  );


  const handleSendText = useCallback(() => {
    if (!hasText) return;

    sendMessage(message, {
      onSuccess: (r: SendMessageResponse) => {
        setMessage("");
      }
    });
  }, [hasText, message, sendMessage]);

  const openCamera = () => {
    setActionSheetVisible(false);
    setCameraVisible(true);
  };



  return (
    <ThemedView
      className="border-t flex-row w-full gap-[10px] items-center justify-center border-[#ccc] px-[15px] py-3 min-h-[70px]"
      style={{ paddingBottom: insets.bottom }}
    >
      <TouchableOpacity
        onPress={() => setActionSheetVisible(true)}
        className="p-[5px]"
      >
        <Ionicons name="add" size={28} color="#007AFF" />
      </TouchableOpacity>

      <TextInput
        className="border flex-1 border-[#ddd] rounded-[20px] px-3 py-2 text-base leading-[22px] bg-white min-h-[40px] max-h-[110px] text-black"
        value={message}
        onChangeText={onChangeText}
        placeholder="Escribe un mensaje..."
        placeholderTextColor="#999"
        multiline
        numberOfLines={4}
        maxLength={1000}
        textAlignVertical="top"
        scrollEnabled={true}
      />

      <View onTouchEnd={handleSendText}>
        <Icon name="send.fill" size={24} color={sendIconColor} />
      </View>

      <ActionSheetModal
        visible={actionSheetVisible}
        onClose={() => setActionSheetVisible(false)}
        onCameraPress={openCamera}
      />

      <CameraModal
        visible={cameraVisible}
        onClose={() => setCameraVisible(false)}
        onSend={handleSendImage}
      />
    </ThemedView>
  );
}

export default React.memo(Footer);
