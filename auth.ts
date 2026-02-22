import { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { jwtDecode } from "jwt-decode";


export const authOptions: NextAuthOptions = {
    pages: {
        signIn: "/login"
    },
    providers: [
        // الطريقه الهستخدمها
        Credentials({
            name: "Credentials",
            // شكل الجي من الباك
            credentials: {
                email: {},
                password: {}
            },
            // call api signin
            authorize: async (credentials) => {
                const response = await fetch(`${process.env.API}/auth/signin`, {
                    method: "post",
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password
                    }),
                    headers: {
                        "Content-Type": "application/json"
                    }
                })
                const payload = await response.json()
                console.log(payload)

                if (payload.message == "success") {
                    const decode: { id: string } = jwtDecode(payload.token)
                    return {
                        id: decode.id,
                        user: payload.user,
                        token: payload.token
                    }
                } else {
                    throw new Error("invalid email or password")
                }
            }
        })
    ],
    callbacks: {
        // هوصل عن طريق السرفر
        async jwt({ token, user }) {
           if(user){
             token.user = user.user
            token.token = user.token
           }
            return token //encrypted object
        },
        // by browser
        async session({ session, token }) {
            session.user = token.user
            return session
        }
    }
}
