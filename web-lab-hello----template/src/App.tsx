import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Portfolio from './pages/Portfolio'
import UIKit from './pages/UIKit'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Portfolio />} />
          <Route path="ui-kit" element={<UIKit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
