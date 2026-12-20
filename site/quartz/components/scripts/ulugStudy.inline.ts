import { FullSlug, resolveRelative } from "../../util/path"

interface StudyEntry {
  slug: string
  title: string
  kind: string
  ts: number
}

interface StudyState {
  bookmarks: StudyEntry[]
  completed: StudyEntry[]
  recent: StudyEntry[]
}

const STORAGE_KEY = "ulug_study_logbook_v1"

function loadStudyState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { bookmarks: [], completed: [], recent: [] }
    const parsed = JSON.parse(raw)
    return {
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
    }
  } catch {
    return { bookmarks: [], completed: [], recent: [] }
  }
}

function saveStudyState(state: StudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(new CustomEvent("ulug:study-updated", { detail: state }))
}

function navigateToSlug(currentSlug: FullSlug, targetSlug: string): void {
  const href = resolveRelative(currentSlug, targetSlug as FullSlug)
  const url = new URL(href, window.location.href)
  if (typeof window.spaNavigate === "function") {
    window.spaNavigate(url)
  } else {
    window.location.href = url.toString()
  }
}

async function jumpToRandomNode(currentSlug: FullSlug): Promise<void> {
  try {
    const data = await fetchData
    const candidates = Object.keys(data).filter((s) => {
      if (s === currentSlug || s === "index") return false
      if (s.endsWith("/index") || s.startsWith("00-Baslangic/") || s.startsWith("tags/")) {
        return false
      }
      return true
    })
    if (candidates.length === 0) return
    const pick = candidates[Math.floor(Math.random() * candidates.length)]
    navigateToSlug(currentSlug, pick)
  } catch {
    // ignore if contentIndex not ready
  }
}

document.addEventListener("nav", (ev) => {
  const currentSlug = ((ev as CustomEvent<{ url: FullSlug }>).detail?.url ??
    (document.body.dataset.slug as FullSlug) ??
    "index") as FullSlug

  const cleanups: Array<() => void> = []
  const bind = (
    el: EventTarget | null | undefined,
    type: string,
    handler: EventListenerOrEventListenerObject,
  ) => {
    if (!el) return
    el.addEventListener(type, handler)
    cleanups.push(() => el.removeEventListener(type, handler))
  }

  // 1. Reading Progress Bar & Back-to-Top
  const progressBar = document.querySelector<HTMLElement>("[data-ulug-progress-bar]")
  const backTopBtn = document.querySelector<HTMLButtonElement>("[data-ulug-back-top]")

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight
    if (progressBar) {
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      progressBar.style.width = `${pct.toFixed(1)}%`
    }
    if (backTopBtn) {
      backTopBtn.hidden = scrollTop < 380
    }
  }

  if (progressBar || backTopBtn) {
    bind(window, "scroll", updateScrollUI)
    bind(window, "resize", updateScrollUI)
    updateScrollUI()
  }

  bind(backTopBtn, "click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  })

  // 2. Record recently visited inner pages
  const studyBar = document.querySelector<HTMLElement>("[data-ulug-study-bar]")
  const currentTitle =
    studyBar?.dataset.title ||
    document.querySelector("h1.article-title")?.textContent?.trim() ||
    document.title.replace(/\s*·\s*ULUĞ\s*$/, "").trim() ||
    currentSlug
  const currentKind = studyBar?.dataset.kind || "Akademik Düğüm"

  if (currentSlug !== "index" && studyBar) {
    const state = loadStudyState()
    const filtered = state.recent.filter((item) => item.slug !== currentSlug)
    filtered.unshift({
      slug: currentSlug,
      title: currentTitle,
      kind: currentKind,
      ts: Date.now(),
    })
    state.recent = filtered.slice(0, 10)
    saveStudyState(state)
  }

  // 3. Sync UI for Study Bar, TopNav Badge, and Drawer
  const bookmarkBtn = document.querySelector<HTMLButtonElement>("[data-ulug-bookmark-btn]")
  const bookmarkLabel = document.querySelector<HTMLElement>("[data-ulug-bookmark-label]")
  const completeBtn = document.querySelector<HTMLButtonElement>("[data-ulug-complete-btn]")
  const completeLabel = document.querySelector<HTMLElement>("[data-ulug-complete-label]")
  const copyBtn = document.querySelector<HTMLButtonElement>("[data-ulug-copy-link]")
  const copyLabel = document.querySelector<HTMLElement>("[data-ulug-copy-label]")

  const drawer = document.querySelector<HTMLElement>("[data-ulug-drawer]")
  const backdrop = document.querySelector<HTMLElement>("[data-ulug-drawer-backdrop]")
  const drawerClose = document.querySelector<HTMLButtonElement>("[data-ulug-drawer-close]")
  const logbookBadges = Array.from(document.querySelectorAll<HTMLElement>("[data-ulug-logbook-badge]"))

  const renderDrawerSection = (
    container: HTMLElement | null,
    items: StudyEntry[],
    emptyText: string,
    removableKey?: "bookmarks" | "completed",
  ) => {
    if (!container) return
    container.innerHTML = ""
    if (items.length === 0) {
      const p = document.createElement("p")
      p.className = "ulug-drawer-empty"
      p.textContent = emptyText
      container.appendChild(p)
      return
    }
    for (const item of items) {
      const row = document.createElement("div")
      row.className = "ulug-drawer-item"

      const link = document.createElement("a")
      link.className = "ulug-drawer-link internal"
      link.href = resolveRelative(currentSlug, item.slug as FullSlug)

      const strong = document.createElement("strong")
      strong.textContent = item.title
      link.appendChild(strong)

      const small = document.createElement("small")
      small.textContent = item.kind
      link.appendChild(small)

      link.addEventListener("click", () => {
        closeDrawer()
      })

      row.appendChild(link)

      if (removableKey) {
        const rm = document.createElement("button")
        rm.type = "button"
        rm.className = "ulug-drawer-rm"
        rm.setAttribute("aria-label", `${item.title} kaydını kaldır`)
        rm.textContent = "×"
        rm.addEventListener("click", (e) => {
          e.stopPropagation()
          const next = loadStudyState()
          next[removableKey] = next[removableKey].filter((x) => x.slug !== item.slug)
          saveStudyState(next)
          syncAllStudyUI()
        })
        row.appendChild(rm)
      }

      container.appendChild(row)
    }
  }

  const syncAllStudyUI = () => {
    const state = loadStudyState()
    const isBookmarked = state.bookmarks.some((b) => b.slug === currentSlug)
    const isCompleted = state.completed.some((c) => c.slug === currentSlug)

    if (bookmarkBtn) {
      bookmarkBtn.classList.toggle("is-active", isBookmarked)
      bookmarkBtn.setAttribute("aria-pressed", isBookmarked ? "true" : "false")
    }
    if (bookmarkLabel) {
      bookmarkLabel.textContent = isBookmarked ? "Listemde" : "Listeye Ekle"
    }
    if (completeBtn) {
      completeBtn.classList.toggle("is-completed", isCompleted)
      completeBtn.setAttribute("aria-pressed", isCompleted ? "true" : "false")
    }
    if (completeLabel) {
      completeLabel.textContent = isCompleted ? "Tamamlandı ✓" : "Tamamlandı"
    }

    const totalSaved = state.bookmarks.length + state.completed.length
    for (const badge of logbookBadges) {
      badge.textContent = String(totalSaved)
      badge.hidden = totalSaved === 0
    }

    if (drawer) {
      const statBm = drawer.querySelector<HTMLElement>("[data-ulug-stat-bookmarks]")
      const statDone = drawer.querySelector<HTMLElement>("[data-ulug-stat-completed]")
      const statRec = drawer.querySelector<HTMLElement>("[data-ulug-stat-recent]")
      if (statBm) statBm.textContent = String(state.bookmarks.length)
      if (statDone) statDone.textContent = String(state.completed.length)
      if (statRec) statRec.textContent = String(state.recent.length)

      renderDrawerSection(
        drawer.querySelector<HTMLElement>("[data-ulug-list-bookmarks]"),
        state.bookmarks,
        "Henüz çalışma listene sayfa eklemedin.",
        "bookmarks",
      )
      renderDrawerSection(
        drawer.querySelector<HTMLElement>("[data-ulug-list-completed]"),
        state.completed,
        "Tamamladığın bölüm veya modüller burada görünür.",
        "completed",
      )
      renderDrawerSection(
        drawer.querySelector<HTMLElement>("[data-ulug-list-recent]"),
        state.recent.slice(0, 6),
        "Gezdiğin akademik sayfalar burada listelenir.",
      )
    }
  }

  const openDrawer = () => {
    syncAllStudyUI()
    if (drawer) drawer.hidden = false
    if (backdrop) backdrop.hidden = false
  }

  const closeDrawer = () => {
    if (drawer) drawer.hidden = true
    if (backdrop) backdrop.hidden = true
  }

  bind(bookmarkBtn, "click", () => {
    const state = loadStudyState()
    const exists = state.bookmarks.some((b) => b.slug === currentSlug)
    if (exists) {
      state.bookmarks = state.bookmarks.filter((b) => b.slug !== currentSlug)
    } else {
      state.bookmarks.unshift({
        slug: currentSlug,
        title: currentTitle,
        kind: currentKind,
        ts: Date.now(),
      })
    }
    saveStudyState(state)
    syncAllStudyUI()
  })

  bind(completeBtn, "click", () => {
    const state = loadStudyState()
    const exists = state.completed.some((c) => c.slug === currentSlug)
    if (exists) {
      state.completed = state.completed.filter((c) => c.slug !== currentSlug)
    } else {
      state.completed.unshift({
        slug: currentSlug,
        title: currentTitle,
        kind: currentKind,
        ts: Date.now(),
      })
    }
    saveStudyState(state)
    syncAllStudyUI()
  })

  bind(copyBtn, "click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      if (copyLabel) {
        copyLabel.textContent = "Kopyalandı ✓"
        window.setTimeout(() => {
          if (copyLabel) copyLabel.textContent = "Bağlantı"
        }, 1800)
      }
    } catch {
      if (copyLabel) copyLabel.textContent = "Kopyalanamadı"
    }
  })

  // Random Node triggers (Study Bar, Hero, Drawer, 404)
  for (const rBtn of document.querySelectorAll<HTMLButtonElement>("[data-ulug-random-node]")) {
    bind(rBtn, "click", () => {
      closeDrawer()
      void jumpToRandomNode(currentSlug)
    })
  }

  // Open/Close Logbook Drawer triggers
  for (const openBtn of document.querySelectorAll<HTMLButtonElement>("[data-ulug-open-logbook]")) {
    bind(openBtn, "click", (e) => {
      e.preventDefault()
      openDrawer()
    })
  }

  bind(drawerClose, "click", closeDrawer)
  bind(backdrop, "click", closeDrawer)

  const handleKeyDown = (e: Event) => {
    const kev = e as KeyboardEvent
    if (kev.key === "Escape" && drawer && !drawer.hidden) {
      closeDrawer()
    }
  }
  bind(document, "keydown", handleKeyDown)

  // Export & Clear actions inside Drawer
  const exportBtn = drawer?.querySelector<HTMLButtonElement>("[data-ulug-export-logbook]")
  bind(exportBtn, "click", () => {
    const state = loadStudyState()
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "ulug-calisma-defteri.json"
    a.click()
    URL.revokeObjectURL(url)
  })

  const clearBtn = drawer?.querySelector<HTMLButtonElement>("[data-ulug-clear-logbook]")
  bind(clearBtn, "click", () => {
    saveStudyState({ bookmarks: [], completed: [], recent: [] })
    syncAllStudyUI()
  })

  syncAllStudyUI()

  window.addCleanup(() => {
    for (const fn of cleanups) fn()
  })
})
