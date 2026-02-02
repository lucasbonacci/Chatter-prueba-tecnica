import { createContext, ReactNode, useContext, useMemo } from "react";
import { Message } from "../../../../api/domain/chat/chat.types";

interface MessageContextType {
  message: Message;
}

const MessageContext = createContext<MessageContextType | null>(null);

export const useMessageContext = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error("useMessageContext must be used within a MessageProvider");
  }
  return context;
};

interface MessageProviderProps {
  message: Message;
  children: ReactNode;
}

export function MessageProvider({ message, children }: MessageProviderProps) {
  const contextValue: MessageContextType = useMemo(
    () => ({
      message,
    }),
    [message]
  );

  return (
    <MessageContext.Provider value={contextValue}>
      {children}
    </MessageContext.Provider>
  );
}

export default MessageProvider;
