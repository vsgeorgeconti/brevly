import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/home.tsx'
import { Redirect } from './pages/redirect.tsx'
import { NotFound } from './pages/not-found.tsx'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="/:shortUrl" element={<Redirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
