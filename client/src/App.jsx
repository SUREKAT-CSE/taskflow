import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Sidenav from './components/Sidenav'
import Dashboard from './components/Dashboard'
import Projects from './components/Projects'
import Team from './components/Team'
import UserProfile from './components/UserProfile'
import Login from './components/Login'
import Signup from './components/Signup'
import ProtectedRoute from './components/ProtectedRoute'

const AUTH_STORAGE_KEY = 'taskflow_is_authenticated'

function AppLayout() {
  const location = useLocation()
  const hideSidenav = location.pathname === '/login' || location.pathname === '/signup'
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === 'true',
  )

  function handleLoginSuccess() {
    setIsAuthenticated(true)
    localStorage.setItem(AUTH_STORAGE_KEY, 'true')
  }

  return (
    <main className="flex min-h-svh w-full bg-zinc-100 dark:bg-zinc-950">
      {!hideSidenav && <Sidenav />}

      <section className="flex flex-1 p-6 md:p-8">
        <div className="w-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 md:p-8">
          <Routes>
            <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/team" element={<Team />} />
              <Route path="/profile" element={<UserProfile />} />
            </Route>
            <Route
              path="/login"
              element={
                <Login
                  isAuthenticated={isAuthenticated}
                  onLoginSuccess={handleLoginSuccess}
                />
              }
            />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<div>Not Found</div>} />
          </Routes>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
