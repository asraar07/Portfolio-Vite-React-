import React from 'react';

const Experience = () => {
  const experiences = [
    {
      company: "Interface technologies",
      role: "Software Engineer",
      details: [
        "Developed and maintained web applications using JavaScript and React.",
        "Collaborated with a team of developers on agile projects.",
        "Improved application performance by 20% through code optimization.",
        "Implemented RESTful APIs using Node.js and Express, enabling seamless communication between client and server.",
        "Optimized MongoDB queries and indexing strategies to significantly improve application response time and efficiency.",
        "Collaborated with UI/UX designers to develop responsive, accessible, and user-friendly React interfaces across devices.",
        "Integrated third-party APIs and secure payment gateways to enable smooth, reliable, and fast online transactions.",
        "Deployed applications on AWS cloud, ensuring scalability, high availability, and cost-efficient infrastructure management.",
      ],
    },
    {
      company: "iQuasar",
      role: "Software Engineer",
      details: [
        "Assisted in the development of a new e-commerce platform.",
        "Worked on IAM to secure data and Manually Provisioned the accounts.",
        "Participated in code reviews and sprint planning meetings.",
        "Implemented RESTful APIs to improve communication between frontend and backend systems.",
        "Optimized database queries to enhance application performance and reduce load times.",
        "Collaborated with UI/UX team to design responsive and user-friendly interfaces.",
        "Integrated third-party APIs and payment gateways for seamless transactions.",
        "Deployed applications on cloud platforms ensuring scalability and high availability.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-16">
      <h2 className="text-4xl font-bold text-text-primary mb-12 text-center border-b-4 border-accent inline-block pb-1">
        Experience
      </h2>
      <div className="grid md:grid-cols-2 gap-10">
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="p-6 rounded-lg bg-dark-card shadow-2xl transition-all duration-300 hover:shadow-accent/30 hover:scale-[1.02]"
          >
            <h3 className="text-2xl font-semibold text-accent mb-2">{exp.role}</h3>
            <p className="text-xl text-text-primary font-medium mb-4">@ {exp.company}</p>
            <ul className="list-disc ml-5 space-y-3 text-text-secondary">
              {exp.details.map((detail, detailIndex) => (
                <li key={detailIndex} className="pl-2">
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;