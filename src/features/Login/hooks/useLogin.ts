import { useMutation } from "@tanstack/react-query";
import { AuthService } from "../../../api/domain/auth/auth.service";
import { LoginRequest, LoginResponse } from "../../../api/domain/auth/auth.types";
import { BaseError } from "../../../api/errors/BaseError";

export const useLogin = () => {
    return useMutation<LoginResponse, BaseError, LoginRequest>({
        mutationFn: (data: LoginRequest) => AuthService.login(data),
    });
};
