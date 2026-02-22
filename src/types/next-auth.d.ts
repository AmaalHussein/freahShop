import type { User } from "next-auth"
import type { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface User {
    user: {
      role: string
      email: string
      name: string
    }
    token: string
  }

  interface Session {
    user: {
      role: string
      email: string
      name: string
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT extends User {
    idToken?: string
  }
}
