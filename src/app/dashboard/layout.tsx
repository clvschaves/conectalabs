import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cookies } from 'next/headers'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const cookieStore = await cookies()
    const municipioId = cookieStore.get('conecta_municipio_id')?.value

    let municipio = null
    if (municipioId) {
        const { data, error } = await supabase.from('municipios').select('*').eq('id', municipioId).single()
        if (!error && data) {
            municipio = data
        }
    }

    // Fallback if not found or corrupted cookie
    if (!municipio) {
        municipio = {
            nome: "Município Indefinido",
            estado: "BR",
            logo_config: "BR"
        }
    }

    async function signOut() {
        'use server'
        const supabaseServer = await createClient()
        await supabaseServer.auth.signOut()
        redirect('/login')
    }

    return (
        <div className="flex min-h-screen flex-col bg-zinc-50">
            <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-4">
                        {/* Imagem Real da Logo ou Fallback */}
                        {municipio.logo_config === 'BR' ? (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-600 font-bold text-white uppercase">
                                {municipio.logo_config}
                            </div>
                        ) : (
                            <img
                                src={municipio.logo_config}
                                alt={`Logo ${municipio.nome}`}
                                className="h-10 w-auto max-w-[120px] object-contain"
                            />
                        )}
                        <div>
                            <h2 className="text-lg font-semibold leading-none">{municipio.nome}</h2>
                            <p className="text-sm text-zinc-500">Conecta Labs</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden text-sm text-zinc-500 md:block">
                            {user.email}
                        </div>
                        <form action={signOut}>
                            <Button variant="ghost" size="icon" type="submit" title="Sair">
                                <LogOut className="h-5 w-5" />
                                <span className="sr-only">Sair</span>
                            </Button>
                        </form>
                    </div>
                </div>
            </header>

            <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
                {children}
            </main>
        </div>
    )
}
