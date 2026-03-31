import webDev from "../assets/card-icon-web-development.webp";
import uiUx from "../assets/card-icon-ui-ux-design.webp";
import seo from "../assets/card-icon-seo-optimization.webp";

const Services = () => {
  return (
    <section id="services" className="py-12 md:py-20">
      <div className="container">
        {/* title */}
        <div className="text-center mb-12">
          <h2 className="title">Our Web Services</h2>
          <p>Professional solutions tailored to boost your online presence</p>
        </div>
        {/* wrapper */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* card 1 */}
          <div className="card">
            <img src={webDev} alt="web development" />
            <h3>Web Development</h3>
            <p>
              Custom websites built with modern frameworks like Next.js and
              React for optimal performance.
            </p>
            <a href="#contact">View packages &rarr;</a>
          </div>
          {/* card 2 */}
          <div className="card">
            <img src={uiUx} alt="ui ux design" />
            <h3>UI/UX Design</h3>
            <p>
              Beautiful interfaces designed to convert visitors with strategic
              user experience flows.
            </p>
            <a href="#contact">See Portfolio &rarr;</a>
          </div>
          {/* card 3 */}
          <div className="card">
            <img src={seo} alt="seo optimization" />
            <h3>SEO Optimization</h3>
            <p>
              Increase your visibility on search engines with our data-driven
              SEO strategies.
            </p>
            <a href="#contact">Get Audit &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
