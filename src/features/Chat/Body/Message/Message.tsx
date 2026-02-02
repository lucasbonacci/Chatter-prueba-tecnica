import React from "react";
import { View } from "react-native";
import * as MessageView from "../../../../components/MessageView/MessageView";
import ImageLayout from "./Layout/Image";
import Regular from "./Layout/Regular";
import { MessageProvider } from "./Provider";
import { MessageProps } from "./types";

function Message(props: MessageProps) {
  const { message } = props;

  const { isAutoResponse, timestamp, type, id } = message;

  const isReceived = !!isAutoResponse;

  const date = React.useMemo(
    () => new Date(timestamp ?? Date.now()),
    [timestamp]
  );

  return (
    <MessageProvider message={message}>
      <MessageView.Root key={id} isReceived={isReceived}>
        <View className="px-[6px] w-full content-start">
          {type === "image" ? <ImageLayout /> : <Regular />}
        </View>

        <MessageView.BottomComposer
          icon={"check.fill"}
          isReceived={isReceived}
          timestamp={date}
        />
      </MessageView.Root>
    </MessageProvider>
  );
}

export default React.memo(Message);
