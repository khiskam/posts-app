import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormItem, FormLabel } from "../../components/ui/form"
import { Input } from "../../components/ui/input"
import { Button } from "../../components/ui/button"
import { zodResolver } from '@hookform/resolvers/zod';
import { signinSchema, type SigninSchema } from "../../lib/validation"
import { FormError } from "../../components/layout/form-error";
import { useSignin } from "../../api/query/use-signin";

export const Signin = () => {
  const form = useForm<SigninSchema>({
    resolver: zodResolver(signinSchema),
    defaultValues: { email: '', password: '' },
  });

  const { handleSubmit, control } = form;

  const { mutateAsync: signin } = useSignin()

  const handleForm = async (data: SigninSchema) => {
    await signin(data);
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="border rounded-lg p-6 w-96">
        <div className="text-center grid mb-6">
          <h2 className="font-semibold text-xl">
            Welcome back
          </h2>
          <span className="text-sm text-gray-500">
            Sign in to your account
          </span>
        </div>
        <Form {...form}>
          <form className="grid gap-3" onSubmit={handleSubmit(handleForm)}>
            <FormField
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormError error={fieldState.error} />
                </FormItem>
              )} />
            <FormField
              control={form.control}
              name="password"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>
                    Password
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="••••••••" {...field} type="password" />
                  </FormControl>
                  <FormError error={fieldState.error} />
                </FormItem>
              )} />
            <Button className="mt-3 cursor-pointer">
              Sign in
            </Button>
          </form>
        </Form>
      </div>
    </div>
  )
}