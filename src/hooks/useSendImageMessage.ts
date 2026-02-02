import { useCallback } from "react";

import ChatService from "../api/domain/chat/chat.service";
import useAppMutation from "./useAppMutation";

const chatService = new ChatService();

export const useSendImageMessage = () => {
    const send = useCallback(
        async (image: { uri: string; type: string; name: string }) => {
            return chatService.sendImageMessage(image);
        },
        []
    );

    return useAppMutation({ mutationFn: send });
};
