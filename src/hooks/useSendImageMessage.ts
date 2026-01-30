import { useCallback } from "react";

import ChatService from "../api/domain/chat/chat.service";
import useQuery from "./useQuery";

const chatService = new ChatService();

export const useSendImageMessage = () => {
    const get = useCallback(
        async (image: { uri: string; type: string; name: string }) => {
            return chatService.sendImageMessage(image);
        },
        []
    );

    return useQuery({ fetchFn: get });
};
