import Gallery from "./Gallery";
import InfoSidebar from "./InfoSidebar";
import Overview from "./Overview";

interface ProjectData {
  id: number;
  slug: string;
  title: string;
  client: string;
  date: string;
  category: string;
  location: string;
  description: string;
  img: string;
  images: string[];
}

interface ProjectDetailsWrapperProps {
  project: ProjectData;
}

export default function ProjectDetailsWrapper({ project }: ProjectDetailsWrapperProps) {
  const overview = {
    title: "Project Overview",
    paragraphs: [project.description],
  };

  const info = [
    { label: "Client", value: project.client },
    { label: "Date", value: project.date },
    { label: "Category", value: project.category },
    { label: "Location", value: project.location },
  ];

  return (
    <div className="single-project-section pt-60 pb-60">
      <div className="container">
        <div className="row">
          <div className="project-details-wrapper">
            <div className="row">
              <div className="col-xl-9">
                <Overview section={overview} />
              </div>

              <div className="col-xl-3">
                <InfoSidebar info={info} />
              </div>
            </div>

            <Gallery images={project.images} />
          </div>
        </div>
      </div>
    </div>
  );
}
