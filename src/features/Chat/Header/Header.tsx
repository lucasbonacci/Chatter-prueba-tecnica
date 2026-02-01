import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthService } from "../../../api/domain/auth/auth.service";
import { Icon } from "../../../components/Icon/Icon";
import Avatar from "./Avatar";
import Data from "./Data";

function Header() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleLogout = async () => {
    await AuthService.removeToken();
    router.replace("/");
  };

  return (
    <View
      className="flex-row items-center gap-[15px] w-full bg-primary-500 h-[80px] px-4 py-2"
    >
      <Avatar />

      <Data />

      <TouchableOpacity onPress={handleLogout} className="ml-auto p-2">
        <Icon
          name="rectangle.portrait.and.arrow.right"
          size={24}
          color="#FFF"
        />
      </TouchableOpacity>
    </View>
  );
}

export default React.memo(Header);
