interface AboutSectionData {
  subtitle: string;
  title: string;
  text: string;
  image: string;
}

const aboutData: AboutSectionData = {
  subtitle: "About Me",
  title: "Architecture & Design",
  text: "I craft premium architectural designs for residential, commercial, and interior spaces. With expertise in Revit, AutoCAD, and Lumion, I create detailed floor plans, 3D models, and photorealistic visualizations that bring your vision to life.",
  image: "/assets/img/about/1-1.jpg",
};

export default function ArchitectureAbout() {
  return (
    <div className="about-section section-padding border-top">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-6 col-lg-6 col-md-10">
            <div className="about-content-wrapper">
              <div className="section-title">
                <h6>{aboutData.subtitle}</h6>
                <h2>{aboutData.title}</h2>
              </div>

              <div className="p-animation">
                <p>{aboutData.text}</p>
              </div>
            </div>
          </div>

          <div className="col-xl-6 col-lg-6">
            <div className="about-img-wrapper">
              <img src={aboutData.image} alt="About" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
