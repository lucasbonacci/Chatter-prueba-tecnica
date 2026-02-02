import React from "react";
import { Text } from "../../../../../components/Text/Text";
import { getMessageTextColor } from "../../../../../utils/getMessageTextColor";
import { useMessageContext } from "../Provider";

function Regular() {
  const { message } = useMessageContext();

  const { text, isAutoResponse } = message;

  const isReceived = !!isAutoResponse;

  const color = getMessageTextColor(isReceived);

  return (
    <Text type="default" lightColor={color} darkColor={color}>
      {text}
    </Text>
  );
}

export default React.memo(Regular);
