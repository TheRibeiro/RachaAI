"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [isSignUp, setIsSignUp] = useState(false)

    const handleAuth = async () => {
        setLoading(true)
        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                })
                if (error) throw error
                alert("Cadastro realizado! Verifique seu email se a confirmação estiver ativada, ou faça login.")
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })
                if (error) throw error
                router.push("/")
            }
        } catch (error: any) {
            console.error(error)
            alert(error.message || "Erro na autenticação")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-6">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold">RachaAI</h1>
                    <p className="text-slate-500">{isSignUp ? "Crie sua conta" : "Entre na sua conta"}</p>
                </div>
                <div className="space-y-4">
                    <Input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                        type="password"
                        placeholder="Senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={handleAuth}
                        disabled={loading}
                    >
                        {loading ? "Carregando..." : isSignUp ? "Cadastrar" : "Entrar"}
                    </Button>
                    <Button
                        variant="ghost"
                        className="w-full"
                        onClick={() => setIsSignUp(!isSignUp)}
                    >
                        {isSignUp ? "Já tenho conta? Entrar" : "Não tem conta? Cadastre-se"}
                    </Button>
                </div>
            </div>
        </div>
    )
}
