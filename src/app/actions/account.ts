'use server'

import { AuthError } from "next-auth"
import { redirect } from "next/navigation"
import { signIn, signOut } from "@/auth"
import { createAccount, findAccountByEmail, getAccount, setPasswordHash } from "@/lib/store"
import { hashPassword } from "@/lib/password"
import { appBaseUrl, safeCallback } from "@/lib/url"
import { createResetToken, parseResetToken, verifyResetToken } from "@/lib/password-reset"
import { sendPasswordReset } from "@/lib/email"

export type FormResult = { error: string } | null

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/


export async function logIn(_prev: FormResult, formData: FormData): Promise<FormResult> {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: safeCallback(formData.get("callbackUrl")),
    })
  } catch (error) {
    if (error instanceof AuthError) return { error: "Incorrect email/username or password." }
    throw error
  }
  return null
}

export async function signUp(_prev: FormResult, formData: FormData): Promise<FormResult> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 100)
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const confirm = String(formData.get("confirmPassword") ?? "")

  if (!name) return { error: "Please enter your name." }
  if (!EMAIL_RE.test(email) || email.length > 254) return { error: "Please enter a valid email address." }
  if (password.length < 8) return { error: "Your password must be at least 8 characters." }
  if (password !== confirm) return { error: "The passwords do not match." }

  const result = await createAccount(email, name, await hashPassword(password))
  if ("error" in result) return result

  await signIn("credentials", { username: email, password, redirectTo: safeCallback(formData.get("callbackUrl")) })
  redirect("/dashboard")
}


export async function logOut() {
  await signOut({ redirectTo: "/calendar" })
}

export type ResetRequestResult = { error?: string; sent?: boolean } | null

// Always reports success, so the form can't be used to find out which emails have accounts.
export async function requestPasswordReset(_prev: ResetRequestResult, formData: FormData): Promise<ResetRequestResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  if (!email.includes("@")) return { error: "Please enter your email address." }
  try {
    const account = await findAccountByEmail(email)
    if (account?.passwordHash && account.email) {
      const link = `${await appBaseUrl()}/reset-password?token=${encodeURIComponent(createResetToken(account.id, account.passwordHash))}`
      await sendPasswordReset(account.email, account.name, link)
    }
  } catch (err) {
    console.error("[RESET] Could not send reset email:", err)
  }
  return { sent: true }
}

export type ResetResult = { error?: string } | null

export async function resetPassword(_prev: ResetResult, formData: FormData): Promise<ResetResult> {
  const token = String(formData.get("token") ?? "")
  const password = String(formData.get("password") ?? "")
  const confirm = String(formData.get("confirmPassword") ?? "")
  if (password.length < 8) return { error: "Please choose a password of at least 8 characters." }
  if (password !== confirm) return { error: "The two passwords don't match." }
  const parsed = parseResetToken(token)
  const account = parsed ? await getAccount(parsed.userId) : null
  if (!account?.passwordHash || !verifyResetToken(token, account.passwordHash)) {
    return { error: "This reset link has expired or has already been used. Please request a new one." }
  }
  await setPasswordHash(account.id, await hashPassword(password))
  redirect(account.role === "ADMIN" ? "/login?as=admin&reset=1" : "/login?reset=1")
}
