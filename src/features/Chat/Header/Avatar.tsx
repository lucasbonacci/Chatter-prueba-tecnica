import React from "react";
import { ImageBackground } from "react-native";


function Avatar() {
  return (
    <ImageBackground
      source={require("../../../assets/images/chat-avatar.png")}
      className="flex-row rounded-full w-[50px] h-[50px] overflow-hidden bg-transparent border border-white"
      resizeMode="cover"
    />
  );
}

export default React.memo(Avatar);
