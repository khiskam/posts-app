import * as zod from 'zod';

export const signupSchema = zod.object({
  email: zod.email("Email format is incorrect"),
  firstName: zod.string().min(1, "First name is required"),
  password: zod.string()
    .min(1, "Password is required")
    .min(6, "Minimum length of password must be 6 characters")
})

export type SignupSchema = zod.infer<typeof signupSchema>;

export const signinSchema = zod.object({
  email: zod.email("Email format is incorrect"),
  password: zod.string().min(1, "Password is required")
})

export type SigninSchema = zod.infer<typeof signinSchema>;