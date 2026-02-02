import { useCallback } from "react";

import ChatService from "../api/domain/chat/chat.service";
import useAppMutation from "./useAppMutation";

const chatService = new ChatService();

export const useSendTextMessage = () => {
  const send = useCallback(async (text: string) => {
    return chatService.sendTextMessage(text);
  }, []);

  return useAppMutation({ mutationFn: send });
};
