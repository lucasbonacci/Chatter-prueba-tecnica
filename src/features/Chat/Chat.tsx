import { useCallback, useMemo } from "react";
import { KeyboardAvoidingView, Platform, Text } from "react-native";
import { ThemedView } from "../../components/ThemedView/ThemedView";
import { useGetEvents } from "../../hooks/useGetEvents";
import Body from "./Body/Body";
import Loading from "./Body/Loading";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";

export default function Chat() {
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error,
  } = useGetEvents();

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const messages = useMemo(() => {
    const allMessages =
      data?.pages.flatMap((page: any) => page.elements ?? page) ?? [];

    /**
     * Deduplicate messages by ID.
     * This is necessary because new messages are added optimistically (or via socket) to the top,
     * which shifts the offset of subsequent messages in the database.
     * When fetching the next page using offset-based pagination, we might receive messages
     * that we already have (the ones that were pushed down by the new message), causing duplicate keys.
     */
    const uniqueMessagesMap = new Map();
    allMessages.forEach((msg: any) => {
      if (!uniqueMessagesMap.has(msg.id)) {
        uniqueMessagesMap.set(msg.id, msg);
      }
    });

    return Array.from(uniqueMessagesMap.values());
  }, [data]);


  return (
    <ThemedView className="flex-1">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        <Header />

        {isError && (
          <Body
            events={[]}
            onLoadMore={() => fetchNextPage()}
            isLoadingMore={false}
          />
        )}
        {isError && error instanceof Error && (
          <Text className="mt-5 text-center text-red-500">
            Error: {error.message}
          </Text>
        )}

        {isLoading ? (
          <Loading />
        ) : (
          <Body
            events={messages}
            onLoadMore={handleLoadMore}
            isLoadingMore={isFetchingNextPage}
          />
        )}

        <Footer />
      </KeyboardAvoidingView>
    </ThemedView>
  );
}
