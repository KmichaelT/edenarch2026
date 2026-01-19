import graduationImg from "/assets/img/about/Graduation.jpeg";
import shawiImg from "/assets/img/about/S.Hawi General Contractor.jpeg";
import edenarchImg from "/assets/img/about/Founded EdenArch.jpeg";

interface TimelineItem {
  id: number;
  year: string;
  title: string;
  text: string;
  img: string;
  reverse?: boolean;
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    year: "2019",
    title: "Graduation",
    text: "Graduated with a BSc degree in Architecture and Urban Planning from Unity University, completing coursework in architectural design principles, urban planning concepts, and building systems.",
    img: graduationImg,
    reverse: false,
  },
  {
    id: 2,
    year: "2020-2023",
    title: "S.Hawi General Contractor",
    text: "Worked as an Architect and Urban Planner, designing G+30 commercial buildings, developing conceptual plans using AutoCAD, and supervising on-site construction to ensure alignment with designs.",
    img: shawiImg,
    reverse: true,
  },
  {
    id: 3,
    year: "2023",
    title: "Founded EdenArch",
    text: "Launched EdenArch as a freelance architecture and design business, working with companies and individuals as an independent contractor specializing in residential, commercial, and interior design projects.",
    img: edenarchImg,
    reverse: false,
  },
];

export default function TimelineSection() {
  return (
    <div className="timeline-section section-padding pt-0">
      <div className="container">
        <div className="row">
          <div className="timeline-wrapper">
            {timelineData.map((item: TimelineItem) => (
              <div
                key={item.id}
                className={`timeline-item ${
                  item.reverse ? "reverse" : "obverse"
                }`}
              >
                <div className="timeline-line-wrap">
                  <span className="timeline-line"></span>
                </div>

                <div className="timeline-inner">
                  <div className="time-line-point-wrap">
                    <div className="time-line-point"></div>
                  </div>

                  <div
                    className={`timeline-img-wrap ${
                      item.reverse ? "order-1 order-md-2" : ""
                    }`}
                  >
                    <img src={item.img} alt={item.title} />
                  </div>

                  <div
                    className={`timeline-content-wrap ${
                      item.reverse ? "order-2 order-md-1" : ""
                    }`}
                  >
                    <span className="timeline-date">{item.year}</span>
                    <h5 className="timeline-title">{item.title}</h5>
                    <p className="timeline-text">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
