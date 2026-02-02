import { InfiniteData, useQueryClient } from "@tanstack/react-query";
import React, { useCallback, useEffect } from "react";
import { Message } from "../api/domain/chat/chat.types";
import { Socket } from "../api/sockets/Sockets";
import Paginated from "../api/types/paginated";
import { SocketEvent } from "../api/types/socket";

interface SocketProviderProps {
  children: React.ReactNode;
}

const CHAT_EVENTS_KEY = ["chatEvents"] as const;

function SocketProvider({ children }: SocketProviderProps) {
  const queryClient = useQueryClient();

  const handleNewMessage = useCallback(
    (message: Message) => {
      queryClient.setQueryData<InfiniteData<Paginated<Message>>>(CHAT_EVENTS_KEY, (old) => {
        if (!old?.pages?.length) return old;

        const exists = old.pages.some((p) => p.elements?.some((m) => m.id === message.id));
        if (exists) return old;

        const pages = [...old.pages];
        const first = pages[0];

        pages[0] = {
          ...first,
          elements: [message, ...(first.elements ?? [])],
        };

        return { ...old, pages };
      });
    },
    [queryClient]
  );

  useEffect(() => {
    Socket.listen(SocketEvent.NEW_MESSAGE, handleNewMessage);

    const cleanup = () => {
      Socket.stop(SocketEvent.NEW_MESSAGE).catch(console.error);
    };

    return cleanup;
  }, [handleNewMessage]);

  return children;
}

export default React.memo(SocketProvider);
