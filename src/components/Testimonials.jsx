import { useState } from "react";
import testimonials1 from "../assets/testimonials-1.webp";
import testimonials2 from "../assets/testimonials-2.webp";
import testimonials3 from "../assets/testimonials-3.webp";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      image: testimonials1,
      name: "Sarah Johnson",
      role: "Marketing Director, TechCorp",
      text: "The team delivered our project ahead of schedule with exceptional quality. Our online sales increased by 120% within three months!",
    },
    {
      id: 2,
      image: testimonials2,
      name: "Michael Chen",
      role: "CEO, StartupHub",
      text: "From design to deployment, their attention to detail was impressive. They became true partners in our digital transformation journey.",
    },
    {
      id: 3,
      image: testimonials3,
      name: "Emma Rodriguez",
      role: "CMO, GrowthSolutions",
      text: "Their SEO strategy tripled our organic traffic in 6 months. We've seen a dramatic improvement in lead quality and conversion rates.",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1,
    );
  };

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <h2 className="title text-center">client testimonials</h2>
        {/* wrapper */}
        <div className="max-w-3xl mx-auto">
          <div className="testimonialSlider">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonialItem ${
                  index === currentIndex ? "block" : "hidden"
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="size-20 object-cover rounded-full mx-auto mb-4"
                />
                <p className="italic mb-4">"{testimonial.text}"</p>
                <h6>{testimonial.name}</h6>
                <small>{testimonial.role}</small>
              </div>
            ))}
          </div>
          {/* controls */}
          <div id="controls" className="relative">
            <a className="prev" onClick={prevSlide}>
              <div className="absolute bottom-40 -left-5 -translate-y-1/2 z-30">
                <button className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer flex items-center justify-center">
                  &lt;
                </button>
              </div>
            </a>
            <a className="next" onClick={nextSlide}>
              <div className="absolute bottom-40 -right-5 -translate-y-1/2 z-30">
                <button className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer flex items-center justify-center">
                  &gt;
                </button>
              </div>
            </a>
          </div>
          {/* nav dots */}
          <div className="tns-nav flex justify-center gap-2 mt-7">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`rounded-full size-3 ${
                  index === currentIndex
                    ? "bg-blue-500"
                    : "bg-black/40 dark:bg-white/40"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
