import { useMutation } from '@tanstack/react-query';
import { authClient } from '../clients';
import type {  SignUpWithEmailAndPasswordBody } from '../swagger/auth/client.schemas';

export const useSignup = () => {
  return useMutation({
    mutationFn: async ({ email, password, name }: SignUpWithEmailAndPasswordBody) => {
      return await authClient.signUp.email({ email, password, name })
    }
  })
}