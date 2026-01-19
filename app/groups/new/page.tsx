"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { supabase } from "@/lib/supabase"

export default function NewGroupPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [serviceName, setServiceName] = useState("")
    const [totalValue, setTotalValue] = useState("")
    const [slots, setSlots] = useState("")
    const [paymentDay, setPaymentDay] = useState("")

    const handleSubmit = async () => {
        try {
            setIsLoading(true)

            // TODO: Get real user ID from Auth context
            const MOCK_USER_ID = "00000000-0000-0000-0000-000000000000"

            const { error } = await supabase
                .from('groups')
                .insert([
                    {
                        service_name: serviceName,
                        total_value: parseFloat(totalValue),
                        slots: parseInt(slots),
                        payment_day: parseInt(paymentDay),
                        owner_id: MOCK_USER_ID
                    }
                ])

            if (error) throw error

            // Redirect back to home on success
            router.push("/")
            router.refresh()

        } catch (error) {
            console.error('Erro ao criar grupo:', error)
            alert('Erro ao criar grupo. Verifique o console.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center pt-8 animate-in slide-in-from-bottom-4 duration-500">

            <div className="w-full max-w-md px-6 space-y-8">
                {/* Visual Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                    <h1 className="text-2xl font-bold">Criar Novo Grupo</h1>
                </div>

                {/* Form Container */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-800 space-y-6">

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider text-xs">
                                Serviço
                            </label>
                            <Input
                                placeholder="Ex: Netflix, Spotify"
                                className="h-12 text-lg bg-slate-50 dark:bg-slate-950 border-transparent focus:border-primary transition-all rounded-xl"
                                value={serviceName}
                                onChange={(e) => setServiceName(e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider text-xs">
                                    Valor (R$)
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0,00"
                                    className="h-12 text-lg bg-slate-50 dark:bg-slate-950 border-transparent focus:border-primary transition-all rounded-xl"
                                    value={totalValue}
                                    onChange={(e) => setTotalValue(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider text-xs">
                                    Vagas
                                </label>
                                <Input
                                    type="number"
                                    placeholder="4"
                                    className="h-12 text-lg bg-slate-50 dark:bg-slate-950 border-transparent focus:border-primary transition-all rounded-xl"
                                    value={slots}
                                    onChange={(e) => setSlots(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider text-xs">
                                Vencimento (Dia)
                            </label>
                            <Input
                                type="number"
                                placeholder="10"
                                className="h-12 text-lg bg-slate-50 dark:bg-slate-950 border-transparent focus:border-primary transition-all rounded-xl"
                                value={paymentDay}
                                onChange={(e) => setPaymentDay(e.target.value)}
                            />
                        </div>
                    </div>

                    <Button
                        className="w-full h-14 text-lg font-bold bg-primary hover:bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20 transition-all hover:scale-[1.02]"
                        onClick={handleSubmit}
                        disabled={isLoading}
                    >
                        {isLoading ? "Criando..." : <span className="flex items-center gap-2">Criar Grupo <CheckCircle2 className="w-5 h-5" /></span>}
                    </Button>
                </div>
            </div>
        </div>
    )
}
