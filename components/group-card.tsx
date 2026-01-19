import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Users, Calendar, ArrowRight, Wallet } from "lucide-react"

interface GroupCardProps {
    serviceName: string
    totalValue: number
    currentSlots: number
    maxSlots: number
    paymentDay: number
    nextPayment: string
    status: 'pending' | 'collected' | 'late'
}

export function GroupCard({
    serviceName,
    totalValue,
    currentSlots,
    maxSlots,
    paymentDay,
    nextPayment,
    status
}: GroupCardProps) {
    // Calculando valor por pessoa
    const valuePerPerson = totalValue / maxSlots
    const progress = (currentSlots / maxSlots) * 100

    return (
        <Card className="border-0 shadow-lg shadow-slate-200/40 dark:shadow-black/40 overflow-hidden relative group transition-all hover:-translate-y-1 bg-white dark:bg-slate-900">
            {/* Status Indicator Stripe */}
            <div className={`absolute top-0 left-0 w-1.5 h-full transition-colors
                ${status === 'collected' ? 'bg-emerald-500' :
                    status === 'late' ? 'bg-secondary' : 'bg-primary'}`}
            />

            <CardHeader className="pb-2 pt-6 pl-6 pr-4 flex flex-row justify-between items-start space-y-0">
                <div>
                    <h3 className="font-bold text-lg leading-none mb-1 text-slate-900 dark:text-slate-100">{serviceName}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                        R$ {valuePerPerson.toFixed(2).replace('.', ',')} / mês
                    </p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-xl">
                    <Wallet className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </div>
            </CardHeader>

            <CardContent className="pb-4 pl-6 pr-6">
                <div className="space-y-4">
                    {/* Members Progress */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Membros</span>
                            <span>{currentSlots}/{maxSlots}</span>
                        </div>
                        <Progress value={progress} className="h-2 bg-slate-100 dark:bg-slate-800 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-red-400" />
                    </div>

                    {/* Meta Info */}
                    <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-800">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Venc. dia {paymentDay}</span>
                        </div>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="bg-slate-50/50 dark:bg-slate-900/50 p-4 border-t border-slate-100 dark:border-slate-800">
                <Button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 hover:dark:bg-slate-200 font-bold transition-all shadow-md">
                    Gerar Cobrança <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </CardFooter>
        </Card>
    )
}
