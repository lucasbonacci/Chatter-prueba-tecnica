import { Ionicons } from "@expo/vector-icons";
import {
    Modal,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ActionSheetModalProps {
    visible: boolean;
    onClose: () => void;
    onCameraPress: () => void;
}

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
        className={`flex-row items-center py-[15px] border-b border-gray-100 dark:border-gray-800 ${disabled ? "opacity-60" : ""}`}
        onPress={!disabled ? onPress : undefined}
    >
        <Ionicons
            name={icon as any}
            size={24}
            color={disabled ? "#aaa" : "#007AFF"}
        />
        <Text className={`text-lg ml-[15px] text-[#333] dark:text-white ${disabled ? "text-[#aaa] dark:text-gray-500" : ""}`}>
            {label}
        </Text>
    </TouchableOpacity>
);

export default function ActionSheetModal({
    visible,
    onClose,
    onCameraPress,
}: ActionSheetModalProps) {
    const insets = useSafeAreaInsets();

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View className="flex-1 bg-black/50" />
            </TouchableWithoutFeedback>
            <View
                className="bg-white dark:bg-[#1c1c1e] rounded-t-[20px] p-5 absolute bottom-0 w-full"
                style={{ paddingBottom: insets.bottom + 20 }}
            >
                <ActionSheetItem label="Cámara" icon="camera" onPress={onCameraPress} />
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
    );
}
