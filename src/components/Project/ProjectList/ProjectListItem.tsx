import { Link } from "react-router-dom";
import projectData from "@/jsondata/projectData.json";

interface ProjectItem {
  id: number;
  category: string;
  title: string;
  description: string;
  img: string;
}

const projectList: ProjectItem[] = projectData;

export default function ProjectListItem() {
  return (
    <div className="project-list-wrap section-padding pt-0">
      <div className="container">
        {projectList.map((project) => (
          <div className="row align-items-center mt-60" key={project.id}>
            <div className="col-xl-6 col-lg-6">
              <div className="project-list-img">
                <img src={project.img} alt={project.title} loading="lazy" />
              </div>
            </div>

            <div className="col-xl-6 col-lg-6">
              <div className="project-list-content">
                <div className="section-title">
                  <h6>{project.category}</h6>
                  <h2>{project.title}</h2>
                </div>

                <p>{project.description}</p>

                <Link
                  to={`/project-details/${project.id}`}
                  className="read_more_link"
                >
                  <span className="link_text">Read More</span>
                  <span className="link_icon">
                    <i className="las la-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
