import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { DownloadSimple } from '@phosphor-icons/react'
import axios from 'axios'
import { toastError, toastSuccess } from '../utils/toast.tsx'
import { api } from '../http/api.ts'
import { LinkCard } from '../components/link-card.tsx'
import logoSvg from '../assets/logo.svg'
import linkSvg from '../assets/link.svg'

const createLinkSchema = z.object({
  originalUrl: z.string().url('Informe uma url válida.'),
  shortUrl: z.string()
    .min(1, { message: 'Informe uma url minúscula e sem espaço/caracter especial.' })
    .regex(/^[a-z0-9-]+$/, { message: 'Informe uma url minúscula e sem espaço/caracter especial.' }),
})

type CreateLinkForm = z.infer<typeof createLinkSchema>

type Link = {
  id: string
  originalUrl: string
  shortUrl: string
  accessCount: number
  createdAt: string
}

export function Home() {
  const queryClient = useQueryClient()

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CreateLinkForm>({
    resolver: zodResolver(createLinkSchema),
  })

  const { data, isLoading } = useQuery({
    queryKey: ['links'],
    queryFn: async () => {
      const response = await api.get<{ links: Link[] }>('/links')
      return response.data.links
    },
  })

  const { mutateAsync: createLink } = useMutation({
    mutationFn: async (formData: CreateLinkForm) => {
      await api.post('/links', formData)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] })
      reset()
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        toastError('Erro no cadastro', 'Essa URL encurtada já existe.')
      } else {
        toastError('Erro no cadastro', 'Não foi possível criar o link. Tente novamente.')
      }
    },
  })

  const { mutateAsync: deleteLink } = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/links/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] })
      toastSuccess('Link excluído!')
    },
  })

  async function handleExport() {
    const { data } = await api.get<{ url: string }>('/links/export')
    window.open(data.url, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-200 px-4 py-10">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6">

        {/* Logo */}
        <img src={logoSvg} alt="brev.ly" className="h-8 self-center lg:self-start" />

        {/* Content */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">

          {/* Form card */}
          <div className="w-full lg:w-[380px] shrink-0 bg-white rounded-xl p-8 flex flex-col gap-6">
            <h1 className="text-lg font-bold text-gray-600 leading-6">Novo link</h1>

            <form onSubmit={handleSubmit((data) => createLink(data))} className="flex flex-col gap-5">
              <div className="group flex flex-col gap-1">
                <label className="text-xs font-normal uppercase tracking-wide text-gray-500 group-focus-within:text-blue-base transition-colors">
                  Link original
                </label>
                <input
                  {...register('originalUrl')}
                  placeholder="www.exemplo.com.br"
                  className={`border rounded-lg px-4 py-3 text-md text-gray-600 placeholder:text-gray-300 outline-none focus:border-blue-base transition-colors ${errors.originalUrl ? 'border-danger' : 'border-gray-300'}`}
                />
                {errors.originalUrl && (
                  <span className="flex items-center gap-1 text-sm text-danger">
                    <svg width="12" height="12" viewBox="0 0 256 256" fill="currentColor">
                      <path d="M236.8,188.09,149.35,36.22a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z"/>
                    </svg>
                    {errors.originalUrl.message}
                  </span>
                )}
              </div>

              <div className="group flex flex-col gap-1">
                <label className="text-xs font-normal uppercase tracking-wide text-gray-500 group-focus-within:text-blue-base transition-colors">
                  Link encurtado
                </label>
                <div className={`flex items-center border rounded-lg px-4 py-3 gap-1 focus-within:border-blue-base transition-colors ${errors.shortUrl ? 'border-danger' : 'border-gray-300'}`}>
                  <span className="text-md text-gray-400 shrink-0">brev.ly/</span>
                  <input
                    {...register('shortUrl')}
                    placeholder="meu-link"
                    className="flex-1 text-md text-gray-600 placeholder:text-gray-300 outline-none"
                  />
                </div>
                {errors.shortUrl && (
                  <span className="flex items-center gap-1 text-sm text-danger">
                    <svg width="12" height="12" viewBox="0 0 256 256" fill="currentColor">
                      <path d="M236.8,188.09,149.35,36.22a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z"/>
                    </svg>
                    {errors.shortUrl.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-base hover:bg-blue-dark disabled:opacity-60 text-white font-semibold rounded-lg py-3 text-md transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Salvando...' : 'Salvar link'}
              </button>
            </form>
          </div>

          {/* Links card */}
          <div className="w-full bg-white rounded-xl overflow-hidden flex flex-col">
            <div className="relative h-1 w-full bg-transparent">
              {isLoading && (
                <div
                  className="absolute top-0 left-0 h-1 w-1/3 bg-blue-base rounded-full"
                  style={{ animation: 'loading-bar 1.4s ease-in-out infinite' }}
                />
              )}
            </div>
            <div className="p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-600 leading-6">Meus links</h2>
              <button
                onClick={handleExport}
                disabled={!data || data.length === 0}
                className="flex items-center gap-2 border border-gray-200 hover:border-blue-base text-gray-500 text-sm font-semibold rounded-lg px-3 py-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200"
              >
                <DownloadSimple size={16} />
                Baixar CSV
              </button>
            </div>

            <div className="w-full h-px bg-gray-200" />

            {isLoading && (
              <div className="flex flex-col items-center gap-3 py-10">
                <svg className="animate-spin text-gray-300" width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                <span className="text-xs uppercase tracking-wider text-gray-400">Carregando links</span>
              </div>
            )}

            {!isLoading && (!data || data.length === 0) && (
              <div className="flex flex-col items-center gap-3 py-10">
                <img src={linkSvg} alt="" width={32} height={32} />
                <span className="text-xs uppercase tracking-wider text-gray-400">
                  Ainda não existem links cadastrados
                </span>
              </div>
            )}

            {data && data.length > 0 && (
              <div className="flex flex-col">
                {data.map((link, index) => (
                  <LinkCard
                    key={link.id}
                    link={link}
                    onDelete={() => deleteLink(link.id)}
                    showDivider={index < data.length - 1}
                  />
                ))}
              </div>
            )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
