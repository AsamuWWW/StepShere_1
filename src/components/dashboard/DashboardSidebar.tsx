import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { LayoutDashboard, PenLine, FileText, Inbox } from 'lucide-react'

const sidebarItems = [
  { label: '概览', path: '/dashboard', icon: LayoutDashboard },
  { label: '写文章', path: '/dashboard/write', icon: PenLine },
  { label: '投稿审核', path: '/dashboard/submissions', icon: Inbox },
]

export default function DashboardSidebar() {
  const location = useLocation()

  return (
    <aside className="w-56 shrink-0">
      <nav className="space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
