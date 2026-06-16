import { Link } from 'react-router-dom'
import svg404 from '../assets/404.svg'

export function NotFound() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl px-8 py-10 lg:px-16 lg:py-14 flex flex-col items-center gap-6 max-w-145 w-full text-center">
        <img src={svg404} alt="404" className="w-48.5 h-21.25" />
        <h1 className="text-xl font-bold text-gray-600">Link não encontrado</h1>
        <p className="text-md text-gray-500 leading-5">
          O link que você está tentando acessar não existe, foi removido ou é uma URL inválida.{' '}
          Saiba mais em{' '}
          <Link to="/" className="text-blue-base hover:text-blue-dark underline">
            brev.ly
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
