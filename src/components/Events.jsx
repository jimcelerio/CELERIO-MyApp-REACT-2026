import { useState } from "react";

const Events = () => {
  const [activeTab, setActiveTab] = useState(1);

  const events = {
    1: [
      {
        id: 1,
        title: "Digital Transformation Webinar – March 15, 2026",
        description:
          "Learn the latest strategies in digital transformation for businesses of all sizes.",
      },
      {
        id: 2,
        title: "UI/UX Workshop – April 10, 2026",
        description:
          "Hands-on session for creating user-friendly web interfaces.",
      },
      {
        id: 3,
        title: "SEO Strategy Bootcamp – May 5, 2026",
        description:
          "Master the latest SEO techniques to boost online visibility.",
      },
    ],
    2: [
      {
        id: 4,
        title: "StartupHub Launch Event – Jan 2026",
        description:
          "Showcased our latest project success stories with live demos.",
      },
      {
        id: 5,
        title: "TechCorp Annual Meetup – Feb 2026",
        description:
          "Shared insights on web development and marketing strategies.",
      },
      {
        id: 6,
        title: "SEO Optimization Seminar – Dec 2025",
        description:
          "Educational session on improving search engine performance.",
      },
    ],
    3: [
      {
        id: 7,
        title: "AI-Powered Analytics Webinar – March 2026",
        description:
          "Exclusive session on integrating AI into business analytics.",
      },
      {
        id: 8,
        title: "Client Success Spotlight – Jan 2026",
        description:
          "Celebrating our clients' digital achievements with interactive demos.",
      },
    ],
  };

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        {/* wrapper */}
        <div className="max-w-200 mx-auto">
          <h2 className="title text-center">Events</h2>
          {/* links */}
          <div className="flex gap-5 justify-center bg-blue-500 p-5 text-white rounded-3xl mb-10">
            <h6
              className={`eventTab ${activeTab === 1 ? "active" : ""} cursor-pointer`}
              onClick={() => setActiveTab(1)}
            >
              Upcoming
            </h6>
            <h6
              className={`eventTab ${activeTab === 2 ? "active" : ""} cursor-pointer`}
              onClick={() => setActiveTab(2)}
            >
              Past
            </h6>
            <h6
              className={`eventTab ${activeTab === 3 ? "active" : ""} cursor-pointer`}
              onClick={() => setActiveTab(3)}
            >
              Features
            </h6>
          </div>
          {/* content */}
          <div>
            {Object.keys(events).map((tabId) => (
              <div
                key={tabId}
                className={`eventItem ${activeTab === parseInt(tabId) ? "active" : ""}`}
              >
                <div className="eventItemWrap">
                  {events[tabId].map((event) => (
                    <div key={event.id} className="eventCard">
                      <h5>{event.title}</h5>
                      <p>{event.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
