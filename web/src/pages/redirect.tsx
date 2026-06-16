import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../http/api.ts'
import logoIcon from '../assets/logo-icon.svg'

export function Redirect() {
  const { shortUrl } = useParams<{ shortUrl: string }>()
  const navigate = useNavigate()
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchAndRedirect() {
      try {
        const { data } = await api.get(`/links/${shortUrl}`)
        if (cancelled) return
        await api.patch(`/links/${data.link.id}/access`)
        setOriginalUrl(data.link.originalUrl)
        window.location.href = data.link.originalUrl
      } catch {
        if (!cancelled) navigate('/not-found', { replace: true })
      }
    }

    fetchAndRedirect()

    return () => { cancelled = true }
  }, [shortUrl, navigate])

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl px-8 py-10 lg:px-16 lg:py-14 flex flex-col items-center gap-6 max-w-145 w-full text-center">
        <img src={logoIcon} alt="brev.ly" className="h-10" />
        <h1 className="text-xl font-bold text-gray-600">Redirecionando...</h1>
        <p className="text-md text-gray-500 leading-5">
          O link será aberto automaticamente em alguns instantes.{' '}
          {originalUrl && (
            <>
              Não foi redirecionado?{' '}
              <a href={originalUrl} className="text-blue-base hover:text-blue-dark underline">
                Acesse aqui
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
