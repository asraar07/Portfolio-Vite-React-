import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "E-commerce App (MERN Stack)",
      description: "E-commerce app built with MERN Stack, featuring secure authentication, product management, shopping cart, orders, and payments, optimized for scalability, performance, and seamless user experience across devices.",
      github: "https://github.com/asraar07/E-commerce-MERN-Stack-",
    },
    {
      title: "Url Shortner using Node.js",
      description: "URL shortener built with Node.js enabling fast, secure link shortening, custom aliases, analytics, and RESTful API integration for seamless sharing and tracking with Redis caching.",
      github: "https://github.com/asraar07/URL-Shortner-Final-",
    },
    {
      title: "Retrieval Augmented Generation (RAG)",
      description: "RAG project integrates Retrieval-Augmented Generation with LLMs, combining external knowledge retrieval and generative AI to deliver accurate, context-aware, scalable, and intelligent answers for complex queries.",
      github: "https://github.com/asraar07/RAG",
    },
  ];

  return (
    <section id="projects" className="py-16">
      <h2 className="text-4xl font-bold text-text-primary mb-12 text-center border-b-4 border-accent inline-block pb-1">
        My Projects
      </h2>
      <div className="grid md:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="p-6 rounded-lg bg-dark-card shadow-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-accent/30 hover:scale-[1.02]"
          >
            <h3 className="text-2xl font-semibold text-accent mb-3">{project.title}</h3>
            <p className="text-text-secondary mb-6 flex-grow">{project.description}</p>
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-4 inline-block py-2 px-4 text-center rounded bg-accent text-dark-base font-semibold hover:bg-cyan-600 transition duration-300"
            >
              View Project <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;