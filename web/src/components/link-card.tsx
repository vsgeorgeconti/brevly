import { Copy, Trash } from '@phosphor-icons/react'
import { toastSuccess } from '../utils/toast.tsx'

type Link = {
  id: string
  originalUrl: string
  shortUrl: string
  accessCount: number
  createdAt: string
}

type LinkCardProps = {
  link: Link
  onDelete: () => void
  showDivider?: boolean
}

export function LinkCard({ link, onDelete, showDivider = false }: LinkCardProps) {
  const shortUrl = `${import.meta.env.VITE_FRONTEND_URL}/${link.shortUrl}`

  function handleCopy() {
    navigator.clipboard.writeText(shortUrl)
    toastSuccess('Link copiado!')
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4 py-4">
        <div className="flex flex-col gap-1 min-w-0">
          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            className="text-md font-semibold text-blue-base hover:text-blue-dark truncate"
          >
            {shortUrl.replace('http://', '').replace('https://', '')}
          </a>
          <span className="text-sm text-gray-400 truncate">{link.originalUrl}</span>
          <span className="text-sm text-gray-400">{link.accessCount} acessos</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 hover:border-blue-base rounded-lg text-gray-400 hover:text-gray-500 transition-colors cursor-pointer"
          >
            <Copy size={16} />
          </button>
          <button
            onClick={onDelete}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 hover:border-blue-base rounded-lg text-gray-400 hover:text-gray-500 transition-colors cursor-pointer"
          >
            <Trash size={16} />
          </button>
        </div>
      </div>

      {showDivider && <div className="w-full h-px bg-gray-200" />}
    </>
  )
}
