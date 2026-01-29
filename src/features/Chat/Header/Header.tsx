import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthService } from "../../../api/domain/auth/auth.service";
import { Icon } from "../../../components/Icon/Icon";
import { ThemedView } from "../../../components/ThemedView/ThemedView";
import { Color } from "../../../constants/colors";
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
    <ThemedView
      style={[
        styles.headerContainer,
        { paddingTop: insets.top + 8, height: 80 + insets.top },
      ]}
    >
      <Avatar />

      <Data />

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Icon
          name="rectangle.portrait.and.arrow.right"
          size={24}
          color="#FFF"
        />
      </TouchableOpacity>
    </ThemedView>
  );
}

export default React.memo(Header);

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    width: "100%",
    backgroundColor: Color.PRIMARY_500,
    height: 80,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  logoutButton: {
    marginLeft: "auto",
    padding: 8,
  },
});
