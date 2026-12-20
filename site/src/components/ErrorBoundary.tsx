import React from "react"

interface State {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: "" }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || "Beklenmeyen bir hata oluştu." }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6 text-zinc-100">
          <div className="max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
            <div className="font-mono text-xs font-semibold text-amber-400">SİSTEM KORUMASI</div>
            <h1 className="mt-2 text-lg font-bold">Görünüm yüklenirken bir hata oluştu</h1>
            <p className="mt-2 text-xs text-zinc-400">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
