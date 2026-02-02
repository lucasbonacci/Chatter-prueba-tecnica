import { useCallback } from "react";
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

  const messages =
    data?.pages.flatMap((page: any) => {
      return page.elements || page;
    }) || [];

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
        {isError && (
          // @ts-ignore
          <Text style={{ color: 'red', textAlign: 'center', marginTop: 20 }}>Error: {error?.message} {JSON.stringify(error)}</Text>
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
