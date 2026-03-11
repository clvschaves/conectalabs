import { LoginForm } from './LoginForm'

export default function LoginPage() {
    return (
        <div className="flex min-h-svh items-center w-full justify-center p-6 md:p-10 bg-zinc-950 text-white">
            <div className="w-full max-w-sm space-y-6">
                <div className="flex flex-col items-center justify-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Conecta Labs</h1>
                    <p className="text-sm text-zinc-400">Portal do Gestor Municipal</p>
                </div>

                <LoginForm />

                <p className="text-center text-xs text-zinc-500">
                    Acesso restrito a gestores e colaboradores autorizados.
                </p>
            </div>
        </div>
    )
}
