import React from "react";
import { ActivityIndicator, FlatList, ImageBackground, View } from "react-native";
import { getSortedChatEvents } from "../../../redux/chat/chat.selector";
import { useAppSelector } from "../../../redux/hooks";
import Message from "./Message/Message";

interface BodyProps {
  onLoadMore: () => void;
  isLoadingMore: boolean;
}

function Body({ onLoadMore, isLoadingMore }: BodyProps) {
  const events = useAppSelector(getSortedChatEvents);


  const renderItem = React.useCallback(
    ({ item }: { item: any }) => <Message key={item.id} id={item.id} />,
    []
  );

  return (
    <ImageBackground
      source={require("../../../assets/images/chat-bg-pattern.jpg")}
      className="flex-1 w-full"
      resizeMode="repeat"
    >
      <FlatList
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
