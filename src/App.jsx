import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
  return (
    <div className="min-h-screen bg-dark-base font-sans antialiased">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <hr className="my-12 border-text-secondary opacity-20" /> 
        <Experience />
        <hr className="my-12 border-text-secondary opacity-20" />
        <Projects />
        <hr className="my-12 border-text-secondary opacity-20" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;