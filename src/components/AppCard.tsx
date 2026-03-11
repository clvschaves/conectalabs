import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink, Layers } from 'lucide-react'
import Link from 'next/link'

interface AppCardProps {
    app: {
        id: string
        name: string
        description: string
        url: string
    }
    municipioSlug: string
}

export function AppCard({ app, municipioSlug }: AppCardProps) {
    // Append the municipio to the destination URL
    // Examples: https://app.com/?municipio=saopaulo
    const destinationUrl = new URL(app.url)
    destinationUrl.searchParams.set('municipio', municipioSlug)

    return (
        <Card className="flex flex-col overflow-hidden transition-all hover:shadow-md">
            <CardHeader className="bg-zinc-100/50 pb-4">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-900 text-white">
                    <Layers className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{app.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 pt-4">
                <CardDescription className="text-sm text-zinc-600">
                    {app.description}
                </CardDescription>
            </CardContent>
            <CardFooter className="border-t bg-zinc-50/50 pt-4">
                <Button asChild className="w-full gap-2" variant="outline">
                    <Link href={destinationUrl.toString()} target="_blank" rel="noopener noreferrer">
                        Acessar Aplicação <ExternalLink className="h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    )
}
