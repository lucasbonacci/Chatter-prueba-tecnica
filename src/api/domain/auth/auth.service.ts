import { AuthRepository } from "./auth.repository";
import { LoginRequest, LoginResponse } from "./auth.types";
import { TokenStorageService } from "./token.service";

export class AuthService {
    static async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await AuthRepository.login(data);
        await AuthService.setToken(response.token);
        return response;
    }

    static async setToken(token: string): Promise<void> {
        await TokenStorageService.setToken(token);
    }

    static async getToken(): Promise<string | null> {
        return await TokenStorageService.getToken();
    }

    static async removeToken(): Promise<void> {
        await TokenStorageService.removeToken();
    }

    static async clearAuth(): Promise<void> {
        await TokenStorageService.removeToken();
        // NOTE: Add any other cleanup here (e.g., Redux store reset, AsyncStorage clear, etc.)
    }

    static async validateToken(): Promise<boolean> {
        try {
            const token = await AuthService.getToken();
            if (!token) return false;

            await AuthRepository.validate();
            return true;
        } catch (error) {
            await AuthService.clearAuth();
            return false;
        }
    }
}
