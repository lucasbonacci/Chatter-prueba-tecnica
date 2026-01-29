import { createSelector } from "@reduxjs/toolkit";
import { Message } from "../../api/domain/chat/chat.types";
import { RootState } from "../store";

export const getChatEvents = (state: RootState) => state.chatStatus.chatEvents;

export const getChatEventById = (id: string) => (state: RootState) =>
  state.chatStatus.chatEvents?.[id];

export const getChatEventPropertyById =
  <K extends keyof Message>(id: string, key: K) =>
    (state: RootState): Message[K] | undefined =>
      state.chatStatus.chatEvents?.[id]?.[key];

export const getSortedChatEvents = createSelector(
  [getChatEvents],
  (chatEvents) => {
    if (!chatEvents) return [];
    return Object.values(chatEvents).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }
);

export const getChatPagination = (state: RootState) =>
  state.chatStatus.pagination;

export const getMessageInput = (state: RootState) =>
  state.chatStatus.messageInput;
