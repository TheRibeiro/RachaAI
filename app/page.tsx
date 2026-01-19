import { GroupCard } from "@/components/group-card"
import { Button } from "@/components/ui/button"
import { PlusCircle, Bell } from "lucide-react"

export default function Home() {
  // Mock data for MVP
  const myGroups = [
    {
      serviceName: "Netflix Premium",
      totalValue: 55.90,
      currentSlots: 4,
      maxSlots: 4,
      paymentDay: 10,
      nextPayment: "10/02",
      status: "pending" as const
    },
    {
      serviceName: "Spotify Family",
      totalValue: 34.90,
      currentSlots: 2,
      maxSlots: 6,
      paymentDay: 5,
      nextPayment: "05/02",
      status: "collected" as const
    },
    {
      serviceName: "ChatGPT Plus",
      totalValue: 120.00,
      currentSlots: 3,
      maxSlots: 5,
      paymentDay: 15,
      nextPayment: "15/02",
      status: "late" as const
    }
  ]

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <section className="flex justify-between items-center py-2">
        <div>
          <h2 className="text-2xl font-bold">Olá, Líder 👋</h2>
          <p className="text-sm text-slate-500">Seus grupos ativos</p>
        </div>
        <Button variant="outline" size="icon" className="rounded-full relative">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
        </Button>
      </section>

      {/* Action Bar */}
      <section>
        <Button className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20 text-md font-medium">
          <PlusCircle className="mr-2 w-5 h-5" /> Novo Grupo
        </Button>
      </section>

      {/* Groups List */}
      <section className="space-y-4">
        {myGroups.map((group, index) => (
          <GroupCard
            key={index}
            {...group}
          />
        ))}
      </section>

      {/* Empty State (Hidden if has groups, but good for code structure) */}
      {myGroups.length === 0 && (
        <div className="text-center py-10 space-y-3 opacity-60">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
            <PlusCircle className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-500">Você ainda não tem grupos.</p>
        </div>
      )}
    </div>
  )
}
