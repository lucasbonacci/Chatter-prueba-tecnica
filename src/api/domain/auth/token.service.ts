import * as SecureStore from "expo-secure-store";

export class TokenStorageService {
    private static readonly TOKEN_KEY = "user_token";

    static async setToken(token: string): Promise<void> {
        await SecureStore.setItemAsync(TokenStorageService.TOKEN_KEY, token);
    }

    static async getToken(): Promise<string | null> {
        return await SecureStore.getItemAsync(TokenStorageService.TOKEN_KEY);
    }

    static async removeToken(): Promise<void> {
        await SecureStore.deleteItemAsync(TokenStorageService.TOKEN_KEY);
    }
}
