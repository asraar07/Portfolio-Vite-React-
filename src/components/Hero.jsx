import React from 'react';
import profilePic from '/profile2.jpeg'; // Assuming asset in public folder

const Hero = () => {
  return (
    // Padding and a max-width for content constraint
    <section id="hero" className="pt-24 pb-16 min-h-[80vh] flex items-center">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full max-w-6xl mx-auto">
        <div className="hero-text max-w-3xl animate-fade-in-up">
          {/* Primary Text (Name) in Accent Color for pop */}
          <h1 className="text-5xl sm:text-7xl font-extrabold text-accent leading-tight mb-2">
            Asraar Javeed
          </h1>
          {/* Secondary Text in Primary Text Color */}
          <h2 className="text-3xl sm:text-4xl font-semibold text-text-primary mb-6">
            Software Developer
          </h2>
          {/* Body Text in Secondary Text Color for readability */}
          <p className="text-lg text-text-secondary leading-relaxed">
            Results-driven **Full Stack Developer** with expertise in the **MERN stack** (MongoDB, Express.js, React.js, Node.js), skilled in building scalable, high-performance, and user-centric applications. Proficient in end-to-end development, from designing intuitive frontends to architecting efficient backends. Experienced in leveraging **AWS services** such as S3, EC2, CloudFront, VPC, Athena, Glue, EventBridge, and Route 53 to deliver cloud-native solutions. Adept at optimizing performance, ensuring security, and enhancing user experience. Passionate about **Generative AI**, **Retrieval-Augmented Generation (RAG)**, and fine-tuning machine learning models to create intelligent, data-driven applications that solve complex problems and drive innovation across diverse business environments.
          </p>
        </div>
        
        {/* Profile Picture with modern design: Circular and a subtle shadow/ring effect */}
        <div className="flex-shrink-0 mt-8 md:mt-0">
          <img 
            src={profilePic} 
            alt="Asraar Javeed Profile" 
            className="w-89 h-89 object-cover rounded-full border-4 border-accent shadow-2xl shadow-accent/40 transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;