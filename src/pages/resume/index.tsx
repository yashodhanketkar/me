import { BreadcrumbGen } from "@/components/breadcrumbGen";
import { ResumeEducation } from "./components/education";
import { ResumeExperience } from "./components/experience";
import { ResumeHeader } from "./components/header";
import { ResumeSkills } from "./components/skills";
import { ResumeTitle } from "./components/title";

const ResumePage = () => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <BreadcrumbGen items={[{ title: "Home", url: "/" }, { title: "Resume" }]} />

      <div className="rounded-2xl border border-border/80 bg-background/70 backdrop-blur-sm p-6 md:p-8 space-y-8">
        <ResumeTitle />
        <hr className="border-border/80" />
        <ResumeHeader />
        <hr className="border-border/80" />
        <ResumeExperience />
        <hr className="border-border/80" />
        <ResumeEducation />
        <hr className="border-border/80" />
        <ResumeSkills />
      </div>
    </section>
  );
};

export default ResumePage;
