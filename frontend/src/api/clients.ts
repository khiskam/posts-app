import { QueryClient } from "@tanstack/react-query"
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/auth`
})

export const queryClient = new QueryClient()