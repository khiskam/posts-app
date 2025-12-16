import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormItem, FormLabel } from "../../components/ui/form"
import { Input } from "../../components/ui/input"
import { Button } from "../../components/ui/button"
import { FormError } from "../../components/layout/form-error"
import { signupSchema, type SignupSchema } from "../../lib/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSignup } from "../../api/query/use-signup"

export const Signup = () => {
  const form = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: '', password: '', firstName: '' },
  });

  const { handleSubmit, control } = form;

  const { mutateAsync: signup } = useSignup()

  const handleForm = async ({ email, password, firstName }: SignupSchema) => {
    await signup({ email, password, name: firstName })
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="border rounded-lg p-6 w-96">
        <div className="text-center grid mb-6">
          <h2 className="font-semibold text-xl">
            Get started
          </h2>
          <span className="text-sm text-gray-500">
            Create a new account
          </span>
        </div>
        <Form {...form}>
          <form className="grid gap-3" onSubmit={handleSubmit(handleForm)}>
            <FormField
              control={control}
              name="firstName"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>
                    First name
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormError error={fieldState.error} />
                </FormItem>
              )} />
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
              Sign up
            </Button>
          </form>
        </Form>
      </div>
    </div>
  )
}