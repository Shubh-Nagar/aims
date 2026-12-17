import { paraClinicalDepartments } from '@/data/departments'
import Seo from '@/components/ui/Seo'
import PageHero from '@/components/ui/PageHero'
import DepartmentGrid from '@/components/ui/DepartmentGrid'
import DepartmentTabs from '@/components/ui/DepartmentTabs'

export default function ParaClinicalDepartments() {
  return (
    <>
      <Seo
        title="Para-Clinical Departments | Amaltas Institute of Medical Sciences"
        description="Para-clinical departments at AIMS Dewas — Pathology, Microbiology, Pharmacology, Forensic Medicine & Toxicology and Community Medicine."
        path="/para-clinical-departments"
      />
      <PageHero
        title="Para-Clinical Departments"
        lede="Pathology, Microbiology, Pharmacology, Forensic Medicine & Toxicology and Community Medicine — the bridge between the basic sciences and the wards. Select a department for its full facility details."
        breadcrumb="Infrastructure"
        image="/images/campus/labs.jpg"
      />

      <section className="section-tight pb-16 md:pb-24">
        <div className="container">
          <DepartmentTabs />
          <div className="mt-8">
            <DepartmentGrid departments={paraClinicalDepartments} basePath="/para-clinical-departments" />
          </div>
        </div>
      </section>
    </>
  )
}
