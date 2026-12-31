import type { NextAuthOptions } from "next-auth"
import AzureADProvider from "next-auth/providers/azure-ad"

const clientId = process.env.AZURE_AD_CLIENT_ID?.trim()
const clientSecret = process.env.AZURE_AD_CLIENT_SECRET?.trim()
const tenantId = process.env.AZURE_AD_TENANT_ID?.trim()

export const authOptions: NextAuthOptions = {
  providers:
    clientId && clientSecret && tenantId && process.env.NEXTAUTH_SECRET
      ? [
          AzureADProvider({
            clientId,
            clientSecret,
            tenantId,
            authorization: { params: { scope: "openid profile email" } },
          }),
        ]
      : [],
  pages: { signIn: "/auth/signin" },
  callbacks: {
    async jwt({ token, account, profile }: { token: any; account: any; profile?: any }) {
      // Initial sign in
      if (account && profile) {
        // For Microsoft Entra ID, roles are typically in profile.roles or a custom claim
        token.roles = profile.roles || []

        // If using groups instead of roles
        token.groups = profile.groups || []
      }
      return token
    },
    async session({ session, token }: { session: any; token: any }) {
      // Make roles available on the client
      if (session.user) {
        session.user.roles = token.roles || []
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}
