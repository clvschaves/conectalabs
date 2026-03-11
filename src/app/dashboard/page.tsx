import { AppCard } from '@/components/AppCard'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export default async function DashboardPage() {
    const supabase = await createClient()

    // Buscar aplicações
    const { data: aplicacoes, error } = await supabase.from('aplicacoes').select('*')

    const cookieStore = await cookies()
    const municipioId = cookieStore.get('conecta_municipio_id')?.value

    let municipioSlug = 'indefinido'
    if (municipioId) {
        const { data } = await supabase.from('municipios').select('slug').eq('id', municipioId).single()
        if (data) {
            municipioSlug = data.slug
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Catálogo de Aplicações</h1>
                <p className="text-zinc-500">
                    Acesse os sistemas integrados à plataforma do seu município.
                </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {aplicacoes && aplicacoes.map((app) => (
                    <AppCard key={app.id} app={app} municipioSlug={municipioSlug} />
                ))}
            </div>
        </div>
    )
}
