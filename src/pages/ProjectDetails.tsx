import { useParams } from "react-router-dom";
import Breadcrumb from "@components/Breadcrumb/Breadcrumb";
import ProjectDetailsWrapper from "@components/Project/ProjectDetailsWrapper/ProjectDetailsWrapper";

import projectData from "@/jsondata/projectData.json";

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const projectId = parseInt(id || "1", 10);
  const project = projectData.find((p) => p.id === projectId) || projectData[0];

  return (
    <>
      <Breadcrumb
        title={project.title}
        bgImg={project.img}
        breadcrumbs={[
          { name: "Home", to: "/" },
          { name: "Projects", to: "/project-slider" },
          { name: project.title },
        ]}
      />

      <ProjectDetailsWrapper project={project} />
    </>
  );
}
