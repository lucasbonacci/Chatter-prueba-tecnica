import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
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
                <View style={styles.permissionContainer}>
                    <Text style={styles.message}>
                        We need your permission to show the camera
                    </Text>
                    <TouchableOpacity onPress={requestPermission} style={styles.button}>
                        <Text style={styles.text}>Grant Permission</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Text style={styles.text}>Close</Text>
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
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {photo ? (
                    <View style={styles.previewContainer}>
                        <Image source={{ uri: photo }} style={styles.preview} />
                        <View style={styles.previewHeader}>
                            <TouchableOpacity onPress={handleClose} style={styles.closeIconContainer}>
                                <Icon name="xmark" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.previewControls}>
                            <TouchableOpacity onPress={handleRetake} style={styles.controlBtn}>
                                <Icon name="trash.fill" size={30} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                                <Icon name="paperplane.fill" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <View style={styles.cameraContainer}>
                        <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
                        <View style={styles.cameraControls}>
                            <TouchableOpacity onPress={handleClose} style={styles.closeIconContainer}>
                                <Icon name="xmark" size={24} color="white" />
                            </TouchableOpacity>
                            <View style={styles.bottomControls}>
                                <TouchableOpacity
                                    onPress={toggleCameraFacing}
                                    style={styles.iconButton}
                                >
                                    <Icon name="arrow.triangle.2.circlepath" size={30} color="white" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={takePicture}
                                    style={styles.captureButton}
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "black",
    },
    permissionContainer: {
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    message: {
        textAlign: "center",
        paddingBottom: 10,
        color: "white",
    },
    cameraContainer: {
        flex: 1,
        position: 'relative',
    },
    camera: {
        flex: 1,
    },
    cameraControls: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "space-between",
        padding: 20,
    },
    bottomControls: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 30,
    },
    captureButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: "rgba(255,255,255,0.3)",
        borderWidth: 4,
        borderColor: "white",
        justifyContent: "center",
        alignItems: "center",
    },
    iconButton: {
        padding: 10,
    },
    closeIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    button: {
        alignItems: "center",
        backgroundColor: "#2196F3",
        padding: 10,
        borderRadius: 5,
        margin: 10,
    },
    closeButton: {
        alignItems: "center",
        padding: 10,
        marginTop: 20,
    },
    text: {
        color: "white",
        fontSize: 16,
    },
    previewContainer: {
        flex: 1,
    },
    preview: {
        flex: 1,
    },
    previewHeader: {
        position: "absolute",
        top: 20,
        left: 20,
        zIndex: 1,
    },
    previewControls: {
        position: "absolute",
        bottom: 30,
        left: 0,
        right: 0,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 40,
        paddingBottom: 20,
    },
    sendButton: {
        backgroundColor: "#007AFF",
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 5,
    },
    controlBtn: {
        padding: 10,
    },
});
