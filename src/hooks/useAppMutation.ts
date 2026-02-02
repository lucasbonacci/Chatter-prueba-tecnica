import { useMutation } from "@tanstack/react-query";

import { BaseError } from "../api/errors/BaseError";

export interface QuerySettings {
  disableGlobalError?: boolean;
}

export interface UseAppMutationOptions<TData = unknown, TError = any>
  extends QuerySettings {
  onSuccess?: (data: TData) => void;

  onError?: (error: BaseError<TError>) => void;

  onSettled?: () => void;
}

interface UseAppMutationConfig<TData = unknown, TVariables = unknown> {
  mutationFn: (opts: TVariables) => Promise<TData>;
}

export default function useAppMutation<
  TData = unknown,
  TError = any,
  TVariables = unknown
>(
  config: UseAppMutationConfig<TData, TVariables>,
  options?: UseAppMutationOptions<TData, TError>
) {
  const { mutationFn } = config;

  const { disableGlobalError, ...restOpts } = options ?? {};

  const opts = disableGlobalError
    ? { onError: () => { }, ...(restOpts ?? {}) }
    : restOpts;

  return useMutation({ mutationFn, ...(opts ?? {}) });
}
