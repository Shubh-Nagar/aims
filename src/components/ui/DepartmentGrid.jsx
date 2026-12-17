import { createElement } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '@/components/ui/Reveal'
import { departmentIcon } from '@/lib/departmentIcons'

const TINTS = [
  { bg: 'bg-brand-50', icon: 'text-brand-600', ghost: 'text-brand-600/10' },
  { bg: 'bg-gold-100', icon: 'text-gold-700', ghost: 'text-gold-600/15' },
  { bg: 'bg-brand-100', icon: 'text-brand-700', ghost: 'text-brand-700/10' },
]

/** One department tile. `group` adds a small label naming its teaching group. */
export function DepartmentCard({ department, to, group, index = 0 }) {
  const icon = departmentIcon(department.id)
  const tint = TINTS[index % TINTS.length]
  return (
    <Link
      to={to}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-500 ease-smooth hover:-translate-y-1 ${tint.bg}`}
    >
      {createElement(icon, {
        className: `absolute -bottom-3 -right-3 h-24 w-24 transition-transform duration-500 ease-smooth group-hover:scale-110 ${tint.ghost}`,
        'aria-hidden': true,
      })}
      <span className={`relative grid h-11 w-11 place-items-center rounded-xl bg-white/70 ${tint.icon}`}>
        {createElement(icon, { className: 'h-5 w-5', 'aria-hidden': true })}
      </span>
      {group && <p className="relative mt-5 text-xs font-medium text-brand-700">{group}</p>}
      <h3 className={`relative text-base font-semibold leading-snug text-brand-900 ${group ? 'mt-1' : 'mt-5'}`}>
        {department.name}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted">{department.summary}</p>
      <span className="relative mt-4 inline-flex -translate-y-1 items-center gap-2 text-sm font-medium text-brand-700 opacity-0 transition-all duration-300 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
        Read more
        <span className="h-px w-5 bg-gold-500 transition-all duration-400 ease-smooth group-hover:w-10" />
      </span>
    </Link>
  )
}

export default function DepartmentGrid({ departments, basePath }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((department, i) => (
        <Reveal as="li" key={department.id} delay={(i % 3) * 0.05}>
          <DepartmentCard department={department} to={`${basePath}/${department.id}`} index={i} />
        </Reveal>
      ))}
    </ul>
  )
}
