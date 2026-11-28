import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { getClassTypes } from "@/app/actions/class-types"
import { PricingManager } from "./components/PricingManager"
import { SetupClassList } from "./components/SetupClassList"
import { classListReady } from "@/lib/class-setup"

export default async function PricingPage() {
  const session = await auth()
  // @ts-ignore
  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  const [classTypes, ready] = await Promise.all([getClassTypes(), classListReady()])

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-2 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-4xl font-heading mb-2">Classes & Pricing</h1>
          <p className="text-foreground/70 font-light">
            The classes you pick from when adding to the calendar. Price changes apply to classes added afterwards.
          </p>
        </div>

        {!ready && <SetupClassList />}
        <PricingManager initialClassTypes={classTypes} />
      </div>
    </div>
  )
}
