import SectionHeading from "@components/SectionHeading/SectionHeading";

interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    id: 1,
    title: "Concept Design_",
    description:
      "Interior Design is the art and science of enhancing the interiors, sometimes including exterior, of a course.",
  },
  {
    id: 2,
    title: "Schematic Design_",
    description:
      "Interior Design is the art and science of enhancing the interiors, sometimes including exterior, of a course.",
  },
  {
    id: 3,
    title: "Construction Drawings_",
    description:
      "Interior Design is the art and science of enhancing the interiors, sometimes including exterior, of a course.",
  },
  {
    id: 4,
    title: "Project Administration_",
    description:
      "Interior Design is the art and science of enhancing the interiors, sometimes including exterior, of a course.",
  },
];

export default function ProcessSection() {
  return (
    <div id="process-2" className="process-section section-padding pb-0">
      <div className="container">
        <div className="row">
          <div className="col-xl-5 col-lg-5">
            <SectionHeading
              title="I Build with Integrity"
              subtitle="My Process"
            />
          </div>
          <div className="col-xl-7 col-lg-7">
            <div className="row mt-40">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className="col-xl-6 col-lg-6 col-md-6 animated"
                >
                  <div className="single-process-wrap">
                    <div className="process-num">
                      <span>{step.id.toString().padStart(2, "0")}</span>
                    </div>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
