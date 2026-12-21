import { HashRouter, Navigate, Route, Routes } from "react-router-dom"
import { ErrorBoundary } from "./components/ErrorBoundary"
import { AppProvider, useApp } from "./lib/store"
import { PlatformProvider } from "./lib/auth"
import { Layout } from "./components/Layout"
import { HomePage } from "./pages/HomePage"
import { DirectoryPage } from "./pages/DirectoryPage"
import { ModulesPage } from "./pages/ModulesPage"
import { MonographsPage } from "./pages/MonographsPage"
import { ExtrasPage } from "./pages/ExtrasPage"
import { LogbookPage } from "./pages/LogbookPage"
import { PageView } from "./pages/PageView"
import { AiStudioPage } from "./pages/AiStudioPage"
import { MemberDashboardPage } from "./pages/MemberDashboardPage"
import { AdminDashboardPage } from "./pages/AdminDashboardPage"
import { ComparePage } from "./pages/ComparePage"
import { ArchivePage } from "./pages/ArchivePage"
import { MapPage } from "./pages/MapPage"
import { CorpusPage } from "./pages/CorpusPage"

function AppRoutes() {
  const { loading, error } = useApp()

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-sm text-zinc-500">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
        <span>ULUĞ akademik kataloğu yükleniyor...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center text-sm text-red-400">
        <p className="font-semibold">Veri yüklenemedi</p>
        <p className="mt-1 text-xs opacity-80">{error}</p>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/directory" element={<DirectoryPage />} />
      <Route path="/modules" element={<ModulesPage />} />
      <Route path="/monographs" element={<MonographsPage />} />
      <Route path="/compare" element={<ComparePage />} />
      <Route path="/ai" element={<AiStudioPage />} />
      <Route path="/member" element={<MemberDashboardPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/extras" element={<ExtrasPage />} />
      <Route path="/archive" element={<ArchivePage />} />
      <Route path="/corpus" element={<CorpusPage />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/tracks" element={<Navigate to="/extras?tab=tracks" replace />} />
      <Route path="/labs" element={<Navigate to="/extras?tab=labs" replace />} />
      <Route path="/logbook" element={<LogbookPage />} />
      <Route path="/p/:slug" element={<PageView />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <AppProvider>
          <PlatformProvider>
            <Layout>
              <AppRoutes />
            </Layout>
          </PlatformProvider>
        </AppProvider>
      </HashRouter>
    </ErrorBoundary>
  )
}
