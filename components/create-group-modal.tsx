import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface CreateGroupModalProps {
    isOpen: boolean
    onClose: () => void
}

export function CreateGroupModal({ isOpen, onClose }: CreateGroupModalProps) {
    if (!isOpen) return null



    // ... inside component

    const handleSubmit = async () => {
        try {
            setIsLoading(true)

            // Mock static user ID for MVP until Auth is implemented
            // In a real app, use: const { data: { user } } = await supabase.auth.getUser()
            const MOCK_USER_ID = "00000000-0000-0000-0000-000000000000" // Placeholder UUID

            const { error } = await supabase
                .from('groups')
                .insert([
                    {
                        service_name: serviceName, // Need to add state for inputs
                        total_value: parseFloat(totalValue),
                        slots: parseInt(slots),
                        payment_day: parseInt(paymentDay),
                        owner_id: MOCK_USER_ID
                    }
                ])

            if (error) throw error

            onClose()
            window.location.reload() // Simple refresh to show new data
        } catch (error) {
            console.error('Erro ao criar grupo:', error)
            alert('Erro ao criar grupo. Verifique o console.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-950 w-full max-w-md rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800">
                    <h2 className="text-lg font-bold">Novo Grupo de Assinatura</h2>
                    <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 rounded-full">
                        <X className="w-4 h-4" />
                    </Button>
                </div>

                {/* Body */}
                <div className="p-4 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            Nome do Serviço
                        </label>
                        <Input placeholder="Ex: Netflix Premium, Spotify Family" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Valor Total (R$)
                            </label>
                            <Input type="number" placeholder="55.90" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Vagas
                            </label>
                            <Input type="number" placeholder="4" max={10} min={2} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            Dia do Vencimento
                        </label>
                        <Input type="number" placeholder="Dia 10" max={31} min={1} />
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                    <Button variant="outline" onClick={onClose} disabled={isLoading}>
                        Cancelar
                    </Button>
                    <Button
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={handleSubmit}
                        disabled={isLoading}
                    >
                        {isLoading ? "Criando..." : "Criar Grupo"}
                    </Button>
                </div>

            </div>
        </div>
    )
}
