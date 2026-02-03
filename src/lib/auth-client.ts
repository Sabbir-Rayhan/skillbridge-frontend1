// src/lib/auth-client.ts
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
    user: {
        additionalFields: {
            role: {
                type: "string",
            },
        },
    },
})

export const { useSession, signIn, signOut } = authClient;