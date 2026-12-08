import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import HomePage from './pages/HomePage'
import LoginPage from "./pages/LoginPage"
import ProtectedRoute from "./components/ProtectedRoute"
import { tables } from "./config/tables"
import TablePage from "./pages/TablePage"
import Nav from "./components/Nav"
import PageBoundary from "./components/PageBoundary"
import SessionProvider from "./context/SessionProvider"

function App() {  
  return (
    <SessionProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh' }}>
          <Nav />
          <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <PageBoundary>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/" element={<HomePage />} />
                <Route element={<ProtectedRoute />}>
                  {tables.map(t => (
                    <Route
                      key={t.path}
                      path={t.path}
                      element={<TablePage key={t.table} table={t.table} label={t.label} filterTable={t.filterTable} filterColumn={t.filterColumn} />}
                    />
                  ))}
                </Route>
              </Routes>
            </PageBoundary>
          </main>
        </div>
      </BrowserRouter>
    </SessionProvider>
  )
}

export default App
