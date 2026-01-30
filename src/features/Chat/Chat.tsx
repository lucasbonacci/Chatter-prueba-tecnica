import { useCallback, useLayoutEffect } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";

import { Message } from "../../api/domain/chat/chat.types";
import Paginated from "../../api/types/paginated";
import { ThemedView } from "../../components/ThemedView/ThemedView";
import { DEFAULT_LIMIT, DEFAULT_OFFSET } from "../../constants/pagination";
import { useGetEvents } from "../../hooks/useGetEvents";
import { getChatEvents, getChatPagination, setChatEvents, setChatPagination, upsertChatEvents } from "../../redux/chat";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import Body from "./Body/Body";
import Loading from "./Body/Loading";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";

export default function Chat() {
  const { mutate: getEvents, isPending } = useGetEvents();

  const dispatch = useAppDispatch();
  const chatEvents = useAppSelector(getChatEvents);
  const paginationState = useAppSelector(getChatPagination) as any;
  const pagination = paginationState?.pagination || paginationState;

  useLayoutEffect(() => {
    getEvents({ limit: DEFAULT_LIMIT, offset: DEFAULT_OFFSET }, { onSuccess });
  }, []);

  const onSuccess = useCallback((data: Paginated<Message>) => {
    const response = data as any;
    const elements = response.elements;
    const paginationData = response.pagination;

    dispatch(setChatEvents(elements));
    dispatch(setChatPagination(paginationData));
  }, []);

  const onLoadMoreSuccess = useCallback((data: Paginated<Message>) => {
    const response = data as any;
    const elements = response.elements;
    const paginationData = response.pagination;

    dispatch(upsertChatEvents(elements));
    dispatch(setChatPagination(paginationData));
  }, []);

  const handleLoadMore = useCallback(() => {
    const hasMore = pagination?.hasMore ?? pagination?.hasNextPage;

    if (!hasMore || isPending) return;

    const nextOffset = pagination.offset + pagination.limit;

    getEvents(
      { limit: DEFAULT_LIMIT, offset: nextOffset },
      {
        onSuccess: onLoadMoreSuccess,
      }
    );
  }, [pagination, isPending, getEvents, onLoadMoreSuccess]);

  const isInitialLoading = isPending && !chatEvents;

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        <Header />

        {isInitialLoading ? (
          <Loading />
        ) : (
          <Body onLoadMore={handleLoadMore} isLoadingMore={isPending} />
        )}

        <Footer />
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
});
