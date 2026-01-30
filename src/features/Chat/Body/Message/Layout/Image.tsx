import { Image } from "expo-image";
import React from "react";
import { StyleSheet } from "react-native";
import { config } from "../../../../../api/config";
import { getChatEventPropertyById } from "../../../../../redux/chat/chat.selector";
import { useAppSelector } from "../../../../../redux/hooks";
import { useMessageContext } from "../Provider";

function ImageLayout() {
    const ctx = useMessageContext();

    const imageUrl = useAppSelector(
        getChatEventPropertyById(ctx.id, "imageUrl")
    );

    const uri = imageUrl?.startsWith("http")
        ? imageUrl
        : `${config.socketUrl}${imageUrl}`;

    return (
        <Image
            source={{ uri }}
            style={styles.image}
            contentFit="cover"
            transition={1000}
        />
    );
}

export default React.memo(ImageLayout);

const styles = StyleSheet.create({
    image: {
        width: 200,
        height: 300,
        borderRadius: 8,
        backgroundColor: "#f0f0f0",
    },
});
