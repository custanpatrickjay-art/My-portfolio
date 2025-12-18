import React, { useEffect, useState, useRef } from "react";
import profile from "./assets/trew.jpg";

function App() {
  const [dark, setDark] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [activeProfile, setActiveProfile] = useState("");

  // Initialize theme from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored ? stored === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const openViewer = (profile) => {
    setActiveProfile(profile);
    setViewerOpen(true);
  };

  const closeViewer = () => {
    setViewerOpen(false);
    setActiveProfile("");
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 80; // adjust if your header height changes
    const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  };

  // Scroll reveal for elements with [data-animate]
  useEffect(() => {
    const els = document.querySelectorAll('[data-animate]');
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-6");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-6");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Disable hoverable interactions briefly while the user is scrolling
  useEffect(() => {
    const timerRef = { id: null };
    const onScroll = () => {
      document.documentElement.classList.add('disable-hover');
      if (timerRef.id) clearTimeout(timerRef.id);
      timerRef.id = setTimeout(() => {
        document.documentElement.classList.remove('disable-hover');
        timerRef.id = null;
      }, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timerRef.id) clearTimeout(timerRef.id);
    };
  }, []);

  return (
   
   <div className="pt-24 min-h-screen bg-black-100 dark:bg-gray-900 text-black-900 dark:text-gray-100">
      {/* Hero Section */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto flex justify-between items-center p-2">
          <div className="flex items-center space-x-4">
  <h1 className="text-2xl font-bold text-primary">My Portfolio</h1>

          </div>
          <div className="flex items-center space-x-2">
            <nav className="space-x-4 hidden md:block mr-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">About</button>
              <button onClick={() => scrollToSection('skills')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">Projects</button>
              <button onClick={() => scrollToSection('resume')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">Resume</button>
              <button onClick={() => scrollToSection('qualifications')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">Qualifications</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 dark:text-gray-200 hover:text-primary px-3 py-1 rounded">Contact</button>
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              <a
                href="https://www.facebook.com/patrick.custan.1"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition hover:scale-110"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2V12h2.2V9.8c0-2.2 1.3-3.4 3.3-3.4.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 2.9h-1.9v7A10 10 0 0022 12z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/patrickcustan/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition hover:scale-110"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4.5 4.5 0 1016.5 13 4.5 4.5 0 0012 8.5zm5.2-2.7a1.05 1.05 0 11-1.05-1.05A1.05 1.05 0 0117.2 5.8z"/>
                </svg>
              </a>
              <a href="#" onClick={(e)=>{e.preventDefault(); openViewer('github'); window.open('https://github.com/your-username','_blank','noopener,noreferrer')}} aria-label="GitHub" className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-900 dark:text-gray-100" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5A12 12 0 000 12.3c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.2.8-.5v-2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 .1 1.6.8 2 .6.1-.5.4-.9.8-1.1-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.3 11.3 0 016 0C17.6 4.1 18.6 4.4 18.6 4.4c.6 1.7.2 3 .1 3.3.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A12 12 0 0024 12.3 12 12 0 0012 .5z" />
                </svg>
              </a>
            </div>
            <button onClick={toggleDark} aria-label="Toggle dark mode" className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:opacity-90">
              {dark ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.22 4.22a1 1 0 011.42 0l.7.7a1 1 0 11-1.42 1.42l-.7-.7a1 1 0 010-1.42zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zm8 7a1 1 0 011-1v-1a1 1 0 10-2 0v1a1 1 0 011 1zM15.78 4.22a1 1 0 010 1.42l-.7.7a1 1 0 11-1.42-1.42l.7-.7a1 1 0 011.42 0zM17 9a1 1 0 100 2h1a1 1 0 100-2h-1zM4.22 15.78a1 1 0 011.42 0l.7-.7a1 1 0 10-1.42-1.42l-.7.7a1 1 0 010 1.42zM15.78 15.78a1 1 0 010-1.42l.7-.7a1 1 0 111.42 1.42l-.7.7a1 1 0 01-1.42 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed social icons bar (site-wide) */}
      <div className="fixed left-6 top-1/3 z-50 hidden md:flex flex-col space-y-3">
        <a
          href="https://www.facebook.com/patrick.custan.1"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="p-2 rounded-full bg-white dark:bg-gray-800 shadow hover:scale-105 transform transition hover:scale-110"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2V12h2.2V9.8c0-2.2 1.3-3.4 3.3-3.4.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 2.9h-1.9v7A10 10 0 0022 12z"/>
          </svg>
        </a>
        <a
          href="https://www.instagram.com/patrickcustan/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="p-2 rounded-full bg-white dark:bg-gray-800 shadow hover:scale-105 transform transition hover:scale-110"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4.5 4.5 0 1016.5 13 4.5 4.5 0 0012 8.5zm5.2-2.7a1.05 1.05 0 11-1.05-1.05A1.05 1.05 0 0117.2 5.8z"/>
          </svg>
        </a>
        <a href="#" onClick={(e)=>{e.preventDefault(); openViewer('github'); window.open("https://patrickjaycustan.github.io/my-portfolio",'_blank','noopener,noreferrer')}} aria-label="GitHub" className="p-2 rounded-full bg-white dark:bg-gray-800 shadow hover:scale-105 transform transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-900 dark:text-gray-100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A12 12 0 000 12.3c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.2.8-.5v-2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 .1 1.6.8 2 .6.1-.5.4-.9.8-1.1-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.3 11.3 0 016 0C17.6 4.1 18.6 4.4 18.6 4.4c.6 1.7.2 3 .1 3.3.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A12 12 0 0024 12.3 12 12 0 0012 .5z"/></svg>
        </a>
      </div>

  <section
  id="home"
  data-animate
  className="
    min-h-[calc(100vh-80px)]
    flex
    flex-col
    items-center
    justify-center
    text-center
    px-6
    bg-gradient-to-b from-black via-[#0b0b0b] to-[#111111]
    transition-all
    duration-700
  "
>


          <img src={profile} alt="Profile" className="w-24 h-24 rounded-full shadow-lg mb-6" />
        <div className="text-center">
     <h2 className="text-4xl font-bold mb-4 text-amber-500">
  Hi, I'm Patrick
</h2>


          <p className="max-w-xl text-gray-600 dark:text-gray-300 mb-8">
    Web Developer 
  </p>
          <p className="text-black-700 mb-4">
          
          </p>
          <button onClick={() => scrollToSection('about')} className="bg-primary text-white px-6 py-3 rounded-md hover:opacity-90 transition">
         
          </button>
        </div>
      </section>

      {/* About Section */}
     <section id="about" data-animate className="bg-white dark:bg-gray-800 py-24 transition-all duration-700">

        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-amber-500">About Me</h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto"> Web Developer and passionate about mobile apps.</p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" data-animate className="bg-white dark:bg-gray-800 py-12 transition-all duration-700">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-amber-500">Skills</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 justify-center max-w-2xl mx-auto">
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">Html</div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">Css</div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">Php</div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">Node.js</div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">React</div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">Tailwind </div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transform hover:-translate-y-1 transition text-gray-700 dark:text-gray-300">JavaScript</div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" data-animate className="py-12 transition-all duration-700">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-amber-500">Resume</h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">Downloadable resume will be available here.</p>
          <div className="mt-6">
            <a href="/resume.pdf" download className="bg-amber-500 text-slate-900 px-6 py-3 rounded-md font-semibold hover:bg-amber-400 hover:scale-105 transition">
              Download Resume
            </a>
          </div>

        </div>
      </section>

      {/* Qualifications Section */}
      <section id="qualifications" data-animate className="bg-white dark:bg-gray-800 py-12 transition-all duration-700">
        <div className="container mx-auto text-center">
         <h2 className="text-3xl font-bold mb-6 text-amber-500">Qualifications</h2>
          <div className="max-w-2xl mx-auto text-left text-gray-700 dark:text-gray-300 space-y-4">
            <div className="p-4 rounded-md bg-white dark:bg-gray-900 hover:shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition transform hover:-translate-y-1 cursor-pointer">
              <h3 className="text-xl font-semibold">Education</h3>
              <p className="mt-2 font-medium">North Eastern Mindanao State University</p>
              <p>Bachelor of Science in Computer Science</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">2022 – Present</p>
            </div>

            <div className="p-4 rounded-md bg-white dark:bg-gray-900 hover:shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition transform hover:-translate-y-1 cursor-pointer">
              <h3 className="text-xl font-semibold">Experience</h3>
              <p className="mt-2 font-medium">Frontend Web Developer (Freelance)</p>
              <p>Developed modern UI websites using React + Tailwind.</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">2023 – Present</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" data-animate className="py-12 transition-all duration-700">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-amber-500">My Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-xl mb-2">Shark Detection App</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                An Android app using YOLOv8 for detecting and classifying sharks in real-time.
              </p>
              <a href="#" className="text-primary hover:underline">View Project</a>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-xl mb-2">Portfolio Website</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                My personal portfolio showcasing my skills, projects, and contact information.
              </p>
              <a href="#" className="text-primary hover:underline">View Project</a>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-xl mb-2">Quiz Android App</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                A gamified quiz application with 30 interactive questions to engage users.
              </p>
              <a href="#" className="text-primary hover:underline">View Project</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" data-animate className="bg-white dark:bg-gray-800 py-12 transition-all duration-700">
        <div className="container mx-auto text-center">
         <h2 className="text-3xl font-bold mb-6 text-amber-500">Contact Me</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">Email: custanpatrickjay@gmail.com</p>
           <p className="text-gray-700 dark:text-gray-300 mb-6">Cellphone#: 09639090638</p>
          <a href="custanpatrickjay@gmail.com" className="bg-amber-500 text-slate-900 px-6 py-3 rounded-md font-semibold hover:bg-amber-400 hover:scale-105 transition">
            Send an Email
          </a>
        </div>
      </section>
      {/* In-site profile viewer (internal pages) */}
      {viewerOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50" onClick={closeViewer} />
          <div className="relative bg-white dark:bg-gray-900 rounded-lg shadow-lg w-11/12 md:w-3/4 lg:w-2/3 max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-bold">{activeProfile === 'facebook' ? 'Facebook — Patrick Custan' : activeProfile === 'instagram' ? 'Instagram — Patrick Custan' : activeProfile === 'github' ? 'GitHub — Patrick Custan' : ''}</h3>
              <div className="flex items-center space-x-3">
                <button onClick={closeViewer} aria-label="Close preview" className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded">Close</button>
              </div>
            </div>
            <div className="p-6 bg-gray-50 dark:bg-gray-800">
              <div className="flex items-start space-x-6">
                <img src={profile} alt="Profile" className="w-20 h-20 rounded-full shadow" />
                <div>
                  <h4 className="font-bold text-xl">Patrick Custan</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Android Developer • Mobile apps • Kotlin, Java</p>
                  <div className="mt-3 flex space-x-3">
                    <button onClick={() => setActiveProfile('facebook')} className={`px-3 py-1 rounded ${activeProfile==='facebook'?'bg-primary text-white':'bg-gray-100 dark:bg-gray-700'}`}>Facebook</button>
                    <button onClick={() => setActiveProfile('instagram')} className={`px-3 py-1 rounded ${activeProfile==='instagram'?'bg-primary text-white':'bg-gray-100 dark:bg-gray-700'}`}>Instagram</button>
                    <button onClick={() => setActiveProfile('github')} className={`px-3 py-1 rounded ${activeProfile==='github'?'bg-primary text-white':'bg-gray-100 dark:bg-gray-700'}`}>GitHub</button>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                {activeProfile === 'facebook' && (
                  <div>
                    <h5 className="font-semibold mb-2">Timeline</h5>
                    <div className="space-y-4">
                      <div className="p-4 bg-white dark:bg-gray-700 rounded shadow">
                        <p className="text-gray-800 dark:text-gray-100">Working on a new Android app using YOLOv8 for real-time detection.</p>
                        <p className="text-sm text-gray-500 mt-2">2 days ago • Patrick Custan</p>
                      </div>
                      <div className="p-4 bg-white dark:bg-gray-700 rounded shadow">
                        <p className="text-gray-800 dark:text-gray-100">Published portfolio update — check out my projects.</p>
                        <p className="text-sm text-gray-500 mt-2">1 week ago • Patrick Custan</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeProfile === 'instagram' && (
                  <div>
                    <h5 className="font-semibold mb-2">Posts</h5>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded" />
                      <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded" />
                      <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded" />
                    </div>
                    <p className="text-sm text-gray-500 mt-3">Short captions and snapshots from recent projects.</p>
                  </div>
                )}

                {activeProfile === 'github' && (
                  <div>
                    <h5 className="font-semibold mb-2">Repositories</h5>
                    <ul className="space-y-3">
                      <li className="p-3 bg-white dark:bg-gray-700 rounded shadow">
                        <div className="flex justify-between">
                          <span className="font-medium">shark-detection-app</span>
                          <span className="text-sm text-gray-500">Kotlin</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Real-time object detection for marine life.</p>
                      </li>
                      <li className="p-3 bg-white dark:bg-gray-700 rounded shadow">
                        <div className="flex justify-between">
                          <span className="font-medium">quiz-android-app</span>
                          <span className="text-sm text-gray-500">Java</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Gamified quiz application.</p>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
