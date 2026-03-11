'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { cookies } from 'next/headers'

export async function login(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const supabase = await createClient()

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error || !data.user) {
        return { error: error?.message || 'Erro de autenticação' }
    }

    // Buscar o perfil do usuário para descobrir seu município
    const { data: perfil } = await supabase.from('perfis').select('municipio_id').eq('id', data.user.id).single()

    if (!perfil?.municipio_id) {
        // Se o admin não vinculou o município, não deixa continuar.
        await supabase.auth.signOut()
        return { error: 'Seu usuário ainda não foi vinculado a um município pelo administrador. Contate o suporte.' }
    }

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set('conecta_municipio_id', perfil.municipio_id, {
        path: '/',
        maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}
