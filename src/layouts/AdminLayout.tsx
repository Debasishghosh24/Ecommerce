import { Outlet } from 'react-router'
import { Sidebar } from '@/components/common/Sidebar'
import { Button } from '@/components/ui'
import { useUIStore } from '@/store/uiStore'

export function AdminLayout() {
  const theme = useUIStore((state) => state.theme)
  const toggleTheme = useUIStore((state) => state.toggleTheme)
  const toggleSidebar = useUIStore((state) => state.toggleAdminSidebar)

  return (
    <div className="flex min-h-dvh bg-bg text-text">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleSidebar}
            className="lg:hidden"
          >
            Menu
          </Button>
          <span className="hidden text-sm font-medium text-text-muted lg:inline">
            Seller Workspace
          </span>
          <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark' : 'Light'}
          </Button>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
