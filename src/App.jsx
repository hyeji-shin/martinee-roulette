import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import RoulettePage from './routes/RoulettePage'
import AdminPage from './routes/AdminPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<RoulettePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
