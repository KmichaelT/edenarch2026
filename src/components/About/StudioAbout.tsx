import { Link } from "react-router-dom";

interface StudioAboutData {
  title: string;
  subtitle: string;
  description: string;
  extraParagraphs: string[];
}

const defaultData: StudioAboutData = {
  title: "About Me",
  subtitle: "About",
  description:
    "I'm Eden Eskinder, an experienced architect and urban planner -",
  extraParagraphs: [
    "passionate about creating functional and aesthetically pleasing spaces. I believe that good design should be accessible to everyone, and I work hard to make sure that my clients' visions become a reality.",
    "My expertise spans urban planning, landscape architecture, interior design, 3D modeling, and producing photorealistic visualizations for presentations and marketing purposes.",
  ],
};

export default function StudioAbout() {
  const { title, subtitle, description, extraParagraphs } = defaultData;
  return (
    <div className="about-section section-padding pt-0 pb-0">
      <div className="container">
        <div className="row">
          <div className="col-xl-5 col-lg-5">
            <div className="section-title">
              <h6>{subtitle}</h6>
              <h2>{title}</h2>
            </div>
          </div>
          <div className="col-xl-7 col-lg-7">
            <div className="about-content-wrap">
              <h3 className="visible-slowly-right">{description}</h3>
              <br />
              {extraParagraphs?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <Link className="link-text mt-30 wow tpfadeUp" to={"/about"}>
                More About Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
