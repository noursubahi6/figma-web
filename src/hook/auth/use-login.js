import { loginRequest } from "@/api/auth/auth-api";
import { useMutation } from "@tanstack/react-query";



export function useLogin() {
  return useMutation({
    mutationFn:
      loginRequest,
  });
}
