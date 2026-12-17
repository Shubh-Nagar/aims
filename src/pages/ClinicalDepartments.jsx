import { clinicalDepartments, hospitalServices } from '@/data/departments'
import Seo from '@/components/ui/Seo'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import DepartmentGrid from '@/components/ui/DepartmentGrid'
import DepartmentTabs from '@/components/ui/DepartmentTabs'

export default function ClinicalDepartments() {
  return (
    <>
      <Seo
        title="Clinical Departments | Amaltas Institute of Medical Sciences"
        description="Clinical departments at AIMS Dewas — medicine, surgery, obstetrics & gynaecology, paediatrics, orthopaedics, ophthalmology, ENT, dermatology, psychiatry, respiratory medicine, anaesthesiology, radiodiagnosis, emergency medicine and dentistry."
        path="/clinical-departments"
      />
      <PageHero
        title="Clinical Departments"
        lede="Fourteen clinical departments at Amaltas Hospital, where students train alongside practising clinicians. Select a department for its full details."
        breadcrumb="Infrastructure"
        image="/images/courses/hospital-training.jpg"
      />

      <section className="section-tight">
        <div className="container">
          <DepartmentTabs />
          <div className="mt-8">
            <DepartmentGrid departments={clinicalDepartments} basePath="/clinical-departments" />
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container">
          <SectionHeading
            title="Hospital services"
            lede="Shared services that support every clinical department at Amaltas Hospital."
          />
          <div className="mt-10">
            <DepartmentGrid departments={hospitalServices} basePath="/clinical-departments" />
          </div>
        </div>
      </section>
    </>
  )
}
