import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { departmentGroups } from '@/data/departments'
import { EASE } from '@/lib/motion'
import SectionHeading from '@/components/ui/SectionHeading'
import SectionBg from '@/components/ui/SectionBg'
import { DepartmentCard } from '@/components/ui/DepartmentGrid'

const PER_PAGE = 4

const departments = departmentGroups.flatMap(({ label, path, departments: list }) =>
  list.map((d) => ({ ...d, group: label, href: `${path}/${d.id}` })),
)

const pages = Array.from({ length: Math.ceil(departments.length / PER_PAGE) }, (_, i) =>
  departments.slice(i * PER_PAGE, i * PER_PAGE + PER_PAGE),
)

const slide = {
  enter: (direction) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
}

export default function Departments() {
  const [[page, direction], setPage] = useState([0, 0])

  const goTo = (target) =>
    setPage(([current]) => [(target + pages.length) % pages.length, target > current ? 1 : -1])
  const step = (delta) =>
    setPage(([current]) => [(current + delta + pages.length) % pages.length, delta > 0 ? 1 : -1])

  return (
    <section className="section relative isolate overflow-hidden">
      <SectionBg variant="wave" />
      <div className="container">
        <SectionHeading
          from="right"
          eyebrow="Departments"
          title="Explore our academic and clinical departments"
          lede="Twenty-two departments, from the pre-clinical and para-clinical sciences to clinical training alongside practising clinicians at Amaltas Hospital."
          action={{ label: 'All departments', to: '/clinical-departments' }}
        />

        <div className="relative mt-14">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.ul
                key={page}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: EASE }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {pages[page].map((department, i) => (
                  <li key={department.id}>
                    <DepartmentCard department={department} to={department.href} group={department.group} index={i} />
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {pages.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous departments"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-brand-900 transition-colors duration-300 hover:border-brand-700 hover:bg-brand-700 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center">
                {pages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show departments page ${i + 1}`}
                    aria-current={i === page}
                    className="group grid h-8 place-items-center px-1"
                  >
                    {/* The visible dot stays small; the button around it is a
                        finger-sized target. */}
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        i === page ? 'w-6 bg-brand-700' : 'w-1.5 bg-line group-hover:bg-gold-400'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next departments"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-brand-900 transition-colors duration-300 hover:border-brand-700 hover:bg-brand-700 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
