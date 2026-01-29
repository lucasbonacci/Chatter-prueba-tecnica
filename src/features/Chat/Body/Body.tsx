import React from "react";
import { ActivityIndicator, FlatList, ImageBackground, StyleSheet, View } from "react-native";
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
      style={styles.bodyContainer}
      resizeMode="repeat"
    >
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        inverted
        overScrollMode="never"
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          isLoadingMore ? (
            <View style={styles.loaderContainer}>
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

const styles = StyleSheet.create({
  bodyContainer: {
    flex: 1,
    width: "100%",
  },
  scrollContent: {
    flexDirection: "column",
    gap: 8,
    flexGrow: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  loaderContainer: {
    paddingVertical: 10,
    alignItems: "center",
  },
});
