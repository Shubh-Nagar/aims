import { Presentation } from 'lucide-react'
import { lectureTheatres, preClinicalDepartments } from '@/data/departments'
import Seo from '@/components/ui/Seo'
import PageHero from '@/components/ui/PageHero'
import Reveal from '@/components/ui/Reveal'
import DepartmentGrid from '@/components/ui/DepartmentGrid'
import DepartmentTabs from '@/components/ui/DepartmentTabs'

export default function PreClinicalDepartments() {
  return (
    <>
      <Seo
        title="Pre-Clinical Departments | Amaltas Institute of Medical Sciences"
        description="Pre-clinical departments at AIMS Dewas — Anatomy, Physiology and Biochemistry, with dissection hall, histology, haematology and research laboratory facilities."
        path="/pre-clinical-departments"
      />
      <PageHero
        title="Pre-Clinical Departments"
        lede="Anatomy, Physiology and Biochemistry — the foundation years, taught across dedicated laboratories, museums and demonstration rooms. Select a department for its full facility details."
        breadcrumb="Infrastructure"
        image="/images/courses/anatomy-lab.jpg"
      />

      <section className="section-tight">
        <div className="container">
          <DepartmentTabs />
          <Reveal className="mt-8 flex flex-col gap-6 rounded-2xl bg-surface p-7 ring-1 ring-line sm:flex-row sm:items-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Presentation className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-brand-900">{lectureTheatres.name}</h2>
              {lectureTheatres.blocks.map((block, i) =>
                block.type === 'text' ? (
                  <p key={i} className="prose-aims mt-1.5 text-sm">
                    {block.body}
                  </p>
                ) : (
                  <p key={i} className="mt-1.5 text-sm text-muted">
                    {block.items.join(' · ')}
                  </p>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 pt-4 md:pb-24">
        <div className="container">
          <DepartmentGrid departments={preClinicalDepartments} basePath="/pre-clinical-departments" />
        </div>
      </section>
    </>
  )
}
