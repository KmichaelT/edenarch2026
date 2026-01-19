interface AboutData {
  title: string;
  image: string;
  paragraphs: string[];
}

const aboutData: AboutData = {
  title: "My Story",
  image: "/assets/img/about/eden_about.jpeg",
  paragraphs: [
    "Hello, I'm Eden Eskinder, a skilled architect and urban planner with a passion for creating functional and aesthetically pleasing spaces. With years of experience in the field, I am proficient in designing floor plan drawings and 3D models, as well as producing photorealistic visualizations.",
    "I have a keen eye for color and texture, and I excel at selecting wall and textile colors and arranging layouts to optimize space and enhance the user experience. My expertise extends to furniture selection and placement, ensuring that each design is optimized for comfort, functionality, and style.",
    "With a strong focus on sustainability, I am committed to creating environmentally friendly and socially responsible designs. Let's work together to bring your vision to life.",
  ],
};

export default function AboutSection() {
  const { title, image, paragraphs } = aboutData;

  return (
    <div id="about-page" className="about-section section-padding">
      <div className="container">
        <div className="row">
          <div className="col-xl-6 col-lg-6 order-2 order-md-1">
            <div className="section-title">
              <div>
                <h2>{title}</h2>
              </div>
            </div>

            <div className="about-content-wrap">
              <h5>{paragraphs[0]}</h5>
              {paragraphs.slice(1).map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </div>

          <div className="col-xl-6 col-lg-6 order-1 order-md-2">
            <div>
              <img src={image} alt={title} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
