import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Modal,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "../../../components/Icon/Icon";

interface CameraModalProps {
    visible: boolean;
    onClose: () => void;
    onSend: (image: { uri: string; type: string; name: string }) => void;
}

export default function CameraModal({
    visible,
    onClose,
    onSend,
}: CameraModalProps) {
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<"back" | "front">("back");
    const [photo, setPhoto] = useState<string | null>(null);
    const cameraRef = useRef<CameraView>(null);
    const insets = useSafeAreaInsets();
    const [loading, setLoading] = useState(false);

    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }

    if (!permission.granted) {
        return (
            <Modal visible={visible} animationType="slide">
                <View className="flex-1 bg-black justify-center items-center p-5">
                    <Text className="text-center pb-2.5 text-white">
                        We need your permission to show the camera
                    </Text>
                    <TouchableOpacity onPress={requestPermission} className="items-center bg-[#2196F3] p-2.5 rounded-[5px] m-2.5">
                        <Text className="text-white text-base">Grant Permission</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onClose} className="items-center p-2.5 mt-5">
                        <Text className="text-white text-base">Close</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        );
    }

    const toggleCameraFacing = () => {
        setFacing((current) => (current === "back" ? "front" : "back"));
    };

    const takePicture = async () => {
        if (cameraRef.current) {
            setLoading(true);
            try {
                const photo = await cameraRef.current.takePictureAsync({
                    quality: 0.7,
                });
                if (photo?.uri) {
                    setPhoto(photo.uri);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
    };

    const handleSend = () => {
        if (photo) {
            const filename = photo.split("/").pop() || "photo.jpg";
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image`;

            onSend({ uri: photo, name: filename, type });
            setPhoto(null);
            onClose();
        }
    };

    const handleRetake = () => {
        setPhoto(null);
    };

    const handleClose = () => {
        setPhoto(null);
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={handleClose}>
            <View className="flex-1 bg-black" style={{ paddingTop: insets.top }}>
                {photo ? (
                    <View className="flex-1">
                        <Image source={{ uri: photo }} style={{ flex: 1 }} />
                        <View className="absolute top-5 left-5 z-10">
                            <TouchableOpacity onPress={handleClose} className="w-10 h-10 rounded-full bg-black/50 justify-center items-center">
                                <Icon name="xmark" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                        <View className="absolute bottom-[30px] left-0 right-0 flex-row justify-between items-center px-10 pb-5">
                            <TouchableOpacity onPress={handleRetake} className="p-2.5">
                                <Icon name="trash.fill" size={30} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleSend} className="bg-[#007AFF] w-[60px] h-[60px] rounded-[30px] justify-center items-center shadow-lg shadow-black/30">
                                <Icon name="paperplane.fill" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <View className="flex-1 relative">
                        <CameraView style={{ flex: 1 }} facing={facing} ref={cameraRef} />
                        <View className="absolute inset-0 justify-between p-5">
                            <TouchableOpacity onPress={handleClose} className="w-10 h-10 rounded-full bg-black/50 justify-center items-center">
                                <Icon name="xmark" size={24} color="white" />
                            </TouchableOpacity>
                            <View className="flex-row justify-between items-center mb-[30px]">
                                <TouchableOpacity
                                    onPress={toggleCameraFacing}
                                    className="p-2.5"
                                >
                                    <Icon name="arrow.triangle.2.circlepath" size={30} color="white" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={takePicture}
                                    className="w-[70px] h-[70px] rounded-[35px] bg-white/30 border-4 border-white justify-center items-center"
                                    disabled={loading}
                                >
                                    {loading && <ActivityIndicator color="#fff" />}
                                </TouchableOpacity>
                                <View style={{ width: 50 }} />
                            </View>
                        </View>
                    </View>
                )}
            </View>
        </Modal >
    );
}


