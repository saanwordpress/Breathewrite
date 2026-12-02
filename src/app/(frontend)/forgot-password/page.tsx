import Link from "next/link"
import { ForgotPasswordForm } from "../login/AuthForms"

export const metadata = { title: "Forgot Password | Breathe Write" }

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen pt-24 items-center justify-center">
      <div className="container mx-auto px-6 max-w-md">
        <div className="bg-card border border-border p-8 rounded-3xl shadow-xl space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-heading mb-2">Forgot your password?</h1>
            <p className="text-foreground/70 font-light text-sm">Enter the email you use for your account and we&rsquo;ll send you a link to choose a new password.</p>
          </div>
          <ForgotPasswordForm />
          <p className="text-center text-sm text-muted-foreground">
            <Link href="/login" className="text-primary underline underline-offset-4">Back to log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
