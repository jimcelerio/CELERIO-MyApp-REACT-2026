import bannerHome from "../assets/banner-home.webp";

const Banner = () => {
  return (
    <section id="home" className="pt-36 pb-12 md:pt-44 md:pb-20">
      <div className="container">
        {/* wrapper */}
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          {/* img */}
          <div>
            <img
              className="rounded-xl shadow-md object-cover"
              src={bannerHome}
              alt="this is 2 people working together"
            />
          </div>
          {/* details */}
          <div>
            <span className="uppercase text-blue-600 font-bold">
              about our program
            </span>
            <h2 className="title">We Deliver Innovative Solutions</h2>
            <p className="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>
            {/* button */}
            <ul className="flex flex-col gap-4 md:flex-row">
              <li>
                <a className="btn btn--blue" href="#about">
                  Learn more
                </a>
              </li>
              <li>
                <a className="btn btn--gray" href="#contact">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
