import { useMutation } from '@tanstack/react-query';
import { authClient } from '../clients';
import type { SignInEmailBody } from '../swagger/auth/client.schemas';

export const useSignin = () => {
  return useMutation({
    mutationFn: async ({email, password}: SignInEmailBody) => {
      return await authClient.signIn.email({email, password })
    }
  })
}