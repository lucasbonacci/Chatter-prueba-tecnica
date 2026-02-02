import React, { useCallback, useEffect, useRef } from "react";
import { ActivityIndicator, FlatList, ImageBackground, View } from "react-native";
import { Message as MessageType } from "../../../api/domain/chat/chat.types";
import Message from "./Message/Message";

interface BodyProps {
  events: MessageType[];
  onLoadMore: () => void;
  isLoadingMore: boolean;
}

function Body({ events, onLoadMore, isLoadingMore }: BodyProps) {
  const flatListRef = useRef<FlatList>(null);
  const latestMessageId = useRef<string | null>(null);

  useEffect(() => {
    if (events.length > 0) {
      const newestMessage = events[0];

      if (
        newestMessage.id !== latestMessageId.current
      ) {
        flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
        latestMessageId.current = newestMessage.id;
      }
    }
  }, [events]);

  const renderItem = useCallback(
    ({ item }: { item: MessageType }) => (
      <Message message={item} />
    ),
    []
  );

  return (
    <ImageBackground
      source={require("../../../assets/images/chat-bg-pattern.jpg")}
      className="flex-1 w-full"
      resizeMode="repeat"
    >
      <FlatList
        ref={flatListRef}
        data={events}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerClassName="flex-col gap-2 flex-grow py-4 px-2"
        showsVerticalScrollIndicator={false}
        inverted
        overScrollMode="never"
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          isLoadingMore ? (
            <View className="py-[10px] items-center">
              <ActivityIndicator size="small" color="#999" />
            </View>
          ) : null
        }
        initialNumToRender={15}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews={true}
      />
    </ImageBackground>
  );
}

export default React.memo(Body);
