import { NavLink } from 'react-router-dom'
import { departmentGroups } from '@/data/departments'

/** Switches between the pre-clinical, para-clinical and clinical pages. */
export default function DepartmentTabs() {
  return (
    <nav aria-label="Department groups">
      <ul className="flex flex-wrap gap-2">
        {departmentGroups.map(({ label, path, departments }) => (
          <li key={path}>
            <NavLink
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'bg-brand-700 text-white' : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
                }`
              }
            >
              {label}
              <span className="tabular-nums opacity-70">{departments.length}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
