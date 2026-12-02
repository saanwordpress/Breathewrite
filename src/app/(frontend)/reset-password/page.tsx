import Link from "next/link"
import { ResetPasswordForm } from "../login/AuthForms"

export const metadata = { title: "Reset Password | Breathe Write" }

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const sp = await searchParams
  const token = typeof sp.token === "string" ? sp.token : ""
  return (
    <div className="flex flex-col w-full bg-background min-h-screen pt-24 items-center justify-center">
      <div className="container mx-auto px-6 max-w-md">
        <div className="bg-card border border-border p-8 rounded-3xl shadow-xl space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-heading mb-2">Choose a new password</h1>
          </div>
          {token ? (
            <ResetPasswordForm token={token} />
          ) : (
            <p className="text-center text-sm font-light">
              This reset link is incomplete. Please <Link href="/forgot-password" className="underline underline-offset-4">request a new one</Link>.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
