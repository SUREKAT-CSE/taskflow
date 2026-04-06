import { NavLink } from 'react-router-dom'

const modules = [
  { label: 'Dashboard', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Team Members', path: '/team' },
]

const user = {
  fullName: 'Aarav Sharma',
  role: 'Project Manager',
}

function Sidenav() {
  const avatarLetter = user.fullName.trim().charAt(0).toUpperCase()

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <h2 className="m-0 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Taskflow
        </h2>

        <nav className="mt-8">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
            Modules
          </p>
          <ul className="m-0 space-y-1 p-0">
            {modules.map((module) => (
              <li key={module.path}>
                <NavLink
                  to={module.path}
                  end={module.path === '/'}
                  className={({ isActive }) =>
                    [
                      'block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition',
                      'dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100',
                      'hover:bg-zinc-200 hover:text-zinc-900 text-zinc-700',
                      isActive
                        ? 'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                        : '',
                    ].join(' ')
                  }
                >
                  {module.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-auto rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white dark:bg-violet-500">
            {avatarLetter}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {user.fullName}
            </p>
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              {user.role}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidenav
