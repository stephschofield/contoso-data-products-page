import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function SignInUnavailable() {
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Sign-in unavailable</CardTitle>
        <CardDescription>
          You can browse public data products and datasets. Access requests and AI search require Microsoft
          sign-in, which has not been configured for this site.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild>
          <Link href="/discover">Browse data products</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
