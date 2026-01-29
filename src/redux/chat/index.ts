import { createSlice } from "@reduxjs/toolkit";

import { chatReducers } from "./chat.reducer";
import { ChatsSlice } from "./chat.types";

const initialState: ChatsSlice = {};

export const chatsSlice = createSlice({
  name: "chatSlice",
  initialState,
  reducers: chatReducers,
});

export const {
  setChatEvents,
  upsertChatEvents,
  setChatPagination,
  setMessageInput,
  setAddEvent,
} = chatsSlice.actions;

export * from "./chat.selector";
