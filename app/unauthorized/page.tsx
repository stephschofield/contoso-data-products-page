import { authOptions } from "@/lib/auth-options"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Access denied</CardTitle>
          <CardDescription>You need an account with the required role to view this page.</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-3">
          {authOptions.providers.length > 0 && (
            <Button asChild>
              <Link href="/auth/signin">Sign in</Link>
            </Button>
          )}
          <Button asChild variant="outline">
            <Link href="/">Return home</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
