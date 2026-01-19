import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Parallax } from "swiper/modules";

interface TestimonialData {
  id: number;
  image: string;
  text: string;
  authorName: string;
  authorTitle: string;
}

const testimonials: TestimonialData[] = [
  {
    id: 1,
    image: "assets/img/testimonial/1-4.jpg",
    text: "Eden's exceptional talent and dedication to her craft are evident in every project she undertakes. Her ability to exceed client expectations is a testament to her expertise and professionalism. We are fortunate to have worked with her.",
    authorName: "Yonas",
    authorTitle: "Senior Architect, S.Hawi Co.",
  },
  {
    id: 2,
    image: "assets/img/testimonial/1-5.jpg",
    text: "Eden's attention to detail and creativity are unmatched. She truly went above and beyond, delivering a breathtaking design that surpassed our wildest dreams. Highly recommended!",
    authorName: "Ms Hirut",
    authorTitle: "Client",
  },
  {
    id: 3,
    image: "assets/img/testimonial/1-6.jpg",
    text: "Working with Eden was an absolute delight! Her innovative designs transformed our space into a stunning and functional masterpiece. Exceeded all expectations!",
    authorName: "Mr Wonde",
    authorTitle: "Client",
  },
  {
    id: 4,
    image: "assets/img/testimonial/1-6.jpg",
    text: "Eden's design transformed our house into a home that perfectly reflects our style and personality. Her exceptional vision and flawless execution exceeded our expectations in every way.",
    authorName: "Nardos",
    authorTitle: "Client",
  },
  {
    id: 5,
    image: "assets/img/testimonial/1-6.jpg",
    text: "Working with Eden was an incredible experience. She not only captured our vision but elevated it with her innovative ideas. Her commitment to excellence surpassed all expectations. Thank you, Eden!",
    authorName: "Genet",
    authorTitle: "Client",
  },
];

export default function Testimonial() {
  return (
    <>
      <div
        id="testimonial-1"
        className="testimonial-section section-padding pb-90"
      >
        <div className="container">
          <div className="row">
            <Swiper
              modules={[Navigation, Autoplay, Parallax]}
              spaceBetween={30}
              slidesPerView={1}
              speed={2000}
              loop
              parallax
              watchSlidesProgress
              className="testimonial-wrapper owl-carousel"
              navigation={{
                nextEl: ".cc__slider__next--btn",
                prevEl: ".cc__slider__prev--btn",
              }}
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide
                  className="single-testimonial-item"
                  key={testimonial.id}
                >
                  <div className="testimonial-img-wrap">
                    <img src={testimonial.image} alt={testimonial.authorName} />
                  </div>
                  <div className="testimonial-content-wrap">
                    <div className="testimonial-text">
                      <p>"{testimonial.text}"</p>
                    </div>
                    <div className="testimonial-author">
                      <h6>{testimonial.authorName}</h6>
                      <p>{testimonial.authorTitle}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="testimonial__controller">
            <button className="cc__slider__next--btn">
              <i className="las la-arrow-left"></i>
            </button>
            <button className="cc__slider__prev--btn">
              <i className="las la-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
