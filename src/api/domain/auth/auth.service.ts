import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { AuthRepository } from "./auth.repository";
import { LoginRequest, LoginResponse } from "./auth.types";

export class AuthService {
    private static readonly TOKEN_KEY = "user_token";

    static async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await AuthRepository.login(data);
        await AuthService.setToken(response.token);
        return response;
    }

    static async setToken(token: string): Promise<void> {
        await SecureStore.setItemAsync(AuthService.TOKEN_KEY, token);
    }

    static async getToken(): Promise<string | null> {
        return await SecureStore.getItemAsync(AuthService.TOKEN_KEY);
    }

    static async removeToken(): Promise<void> {
        if (Platform.OS === "web") {
            localStorage.removeItem(AuthService.TOKEN_KEY);
            return;
        }
        await SecureStore.deleteItemAsync(AuthService.TOKEN_KEY);
    }

    static async validateToken(): Promise<boolean> {
        try {
            const token = await AuthService.getToken();
            if (!token) return false;

            await AuthRepository.validate();
            return true;
        } catch (error) {
            await AuthService.removeToken();
            return false;
        }
    }
}
