import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { logOut } from "@/app/actions/account"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  // @ts-ignore
  if (!session?.user || session.user.role !== 'ADMIN') {
    // Customers are strictly barred from admin routes and redirected to their dashboard/calendar
    redirect('/login?as=admin')
  }

  return (
    <>
      <div className="container mx-auto flex items-center justify-end gap-4 px-6 pt-4 text-sm md:px-12">
        <span className="text-muted-foreground">Logged in as admin</span>
        <Link href="/admin" className="underline underline-offset-4 hover:text-secondary">Dashboard</Link>
        <form action={logOut}>
          <button type="submit" className="rounded-full border border-border px-4 py-1.5 hover:bg-muted">Log Out</button>
        </form>
      </div>
      {children}
    </>
  )
}
