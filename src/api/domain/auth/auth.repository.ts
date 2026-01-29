import { HttpService } from "../../baseRepositories/api/http/axios/axios-http-service";
import { LoginRequest, LoginResponse } from "./auth.types";

export class AuthRepository {
    private static readonly ENDPOINT = "/auth/login";

    static async login(data: LoginRequest): Promise<LoginResponse> {
        return HttpService.postAsync({
            endpoint: AuthRepository.ENDPOINT,
            body: data,
        });
    }

    static async validate(): Promise<void> {
        return HttpService.getAsync({
            endpoint: "/auth/verify",
        });
    }
}
