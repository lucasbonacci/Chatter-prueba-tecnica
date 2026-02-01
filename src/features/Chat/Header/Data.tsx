import React from "react";

import { View } from "react-native";
import { Text } from "../../../components/Text/Text";

function Data() {
  return (
    <View className="flex-col items-start justify-center gap-1 flex-1 w-full bg-transparent">
      <Text type="subtitle" lightColor="#FFF">
        Agustin Levin
      </Text>

      <Text type="defaultItalic" lightColor="#FFF">
        Ult vez. hoy 18:59 hs.
      </Text>
    </View>
  );
}

export default React.memo(Data);
