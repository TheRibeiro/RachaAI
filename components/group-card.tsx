import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Wallet, Calendar } from "lucide-react"

interface GroupCardProps {
    serviceName: string
    totalValue: number
    currentSlots: number
    maxSlots: number
    paymentDay: number
    nextPayment: string
    status?: "pending" | "collected" | "late"
}

export function GroupCard({
    serviceName,
    totalValue,
    currentSlots,
    maxSlots,
    paymentDay,
    nextPayment,
    status = "pending"
}: GroupCardProps) {
    const progress = (currentSlots / maxSlots) * 100
    const valuePerPerson = totalValue / maxSlots

    return (
        <Card className="w-full mb-4 shadow-sm border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-bold flex items-center gap-2">
                            {serviceName}
                        </CardTitle>
                        <CardDescription>Vencimento dia {paymentDay}</CardDescription>
                    </div>
                    <Badge variant={status === "collected" ? "default" : status === "late" ? "destructive" : "secondary"}>
                        {status === "collected" ? "Pago" : status === "late" ? "Atrasado" : "Pendente"}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="pb-2">
                <div className="space-y-4">
                    <div className="flex justify-between text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {currentSlots}/{maxSlots} Membros</span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">R$ {valuePerPerson.toFixed(2)}/pessoa</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex justify-between items-center text-xs text-slate-400">
                        <span className="flex items-center gap-1"><Wallet className="w-3 h-3" /> Total: R$ {totalValue.toFixed(2)}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Próx: {nextPayment}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white" size="sm">
                    Gerar Cobrança (Pix)
                </Button>
            </CardFooter>
        </Card>
    )
}
