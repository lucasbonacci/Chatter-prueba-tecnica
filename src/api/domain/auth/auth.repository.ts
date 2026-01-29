import { HttpService } from "../../baseRepositories/api/http/axios/axios-http-service";
import { LoginRequest, LoginResponse } from "./auth.types";

export class AuthRepository {
    private static readonly LOGIN_ENDPOINT = "/auth/login";
    private static readonly VALIDATE_ENDPOINT = "/auth/verify";

    static async login(data: LoginRequest): Promise<LoginResponse> {
        return HttpService.postAsync({
            endpoint: AuthRepository.LOGIN_ENDPOINT,
            body: data,
        });
    }

    static async validate(): Promise<void> {
        return HttpService.getAsync({
            endpoint: AuthRepository.VALIDATE_ENDPOINT,
        });
    }
}
