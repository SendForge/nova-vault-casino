import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Games from './pages/Games'
import Promotions from './pages/Promotions'
import Account from './pages/Account'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="games" element={<Games />} />
        <Route path="promotions" element={<Promotions />} />
        <Route path="account" element={<Account />} />
      </Route>
    </Routes>
  )
}

export default App