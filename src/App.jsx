import { useState, useEffect } from 'react';
import './index.css';

const Home = () => {
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => observer.observe(element));
    return () => fadeElements.forEach(element => observer.unobserve(element));
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-r from-[#EAF7CF] to-[#CEB5A7] py-8 relative">

      <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center">
        <div className="md:w-full mb-10 md:mb-0 flex items-center justify-center gap-4">
          {/* Barney Image */}
          <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
            <img src="/src/assets/barney.png" alt="Barney" className="w-full h-full object-contain" />
          </div>

          <div className="flex-1 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Hello, I'm <span className="text-[#92828D]">Keneth</span>
            </h1>
            <h2 className="text-2xl text-gray-600 mb-6">Integrative Programming and Technologies 2</h2>
            <p className="text-lg text-gray-700 mb-8 max-w-lg fade-in">
              A third-year BSIT student passionate about technology,
              programming, and innovative system development.
            </p>
            <div className="space-y-4">
              <div className="flex items-center fade-in justify-center">
                <svg className="w-6 h-6 text-[#92828D] mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                </svg>
                <span className="text-gray-700">Location: Abra de Ilog, Occidental Mindoro, Philippines, 5106</span>
              </div>
              <div className="flex items-center fade-in justify-center">
                <svg className="w-6 h-6 text-[#92828D] mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                </svg>
                <span className="text-gray-700">kenethjay289@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Profile Picture */}
          <div className="w-80 h-80 md:w-96 md:h-96 flex-shrink-0">
            <img src="/src/assets/profile.png" alt="Profile Picture" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => observer.observe(element));
    return () => fadeElements.forEach(element => observer.unobserve(element));
  }, []);

  return (
    <section id="about" className="py-16 bg-white relative">

      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">About Me</h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Who I Am</h3>
              <p className="text-gray-600 mb-4">
                I am a third-year Bachelor of Science in Information Technology student
                who thrives at the intersection of logic and creativity—where lines of
                code become solutions and complex systems transform into seamless experiences.
                I am also an only child, which has made me fiercely independent, deeply focused,
                and accustomed to holding myself accountable for the work I put out into the world. 
                Without siblings to rely on, I learned early on to solve problems on my own, 
                to manage my time with intention, and to find comfort in the quiet persistence that long 
                debugging sessions and late-night project builds demand. My family, though small in number,
                 has been immense in their support—fueling my drive to build a future that honors their belief in me. 
                 Together, these parts of who I am—the IT student, the only child, the self-starter—shape
                  the work you see in this portfolio: a collection of projects built not just with technical skill, 
                  but with discipline, purpose, and a quiet determination to keep growing.


              </p>

              <div className="bg-[#EAF7CF] p-6 rounded-lg border-l-4 border-[#92828D] fade-in">
                <h4 className="font-bold text-gray-800 mb-2">My Biggest Accomplishment</h4>
                <p className="text-gray-700">
                  My biggest accomplishment is learning to trust my own creative voice—to design solutions that
                  are not only functional but meaningful—while carrying the quiet responsibility that comes with being an only child.

                  As a designer in the world of IT, I exist at the intersection of form and function.
                  My work is not just about writing code or building systems;
                  it is about crafting experiences that feel intuitive, interfaces that communicate,
                  and designs that solve real human problems. But long before I learned to balance
                  typography with usability, or aesthetics with architecture, I learned something
                  simpler yet far more challenging: how to create on my own.

                  Being an only child meant no built-in collaborator, no sibling to bounce ideas
                  off of when creative block hit, no one to split the weight of a demanding project.
                  Every wireframe I refined, every user flow I mapped, every pixel
                  I debated—I had to push through with my own discipline and determination.
                  That independence could have felt lonely, but instead, it became my greatest creative
                  asset. It taught me to be self-critical yet resilient, to trust my instincts while
                  remaining open to feedback, and to find clarity in solitude—a skill just as valuable
                  in design as mastering Figma or understanding responsive layouts.

                  But my journey as a designer is also shaped by something deeper. Being an only child
                  means my family's hopes rest with me in a singular way. Their belief in my
                  vision—sometimes abstract, sometimes risky—has been the quiet foundation upon which I build.
                  Every project in this portfolio is not just a demonstration of technical skill; it is a reflection
                  of their trust and my promise to turn that trust into something tangible, something beautiful,
                  something that works.

                  My biggest accomplishment, then, is this: I have become a designer who can create independently yet design with empathy—for the users I serve, for the family who supports me,
                  and for the person I am becoming. I no longer see being an only child as working alone;
                  I see it as designing with purpose, knowing that every detail matters because the people
                  counting on me are few, but they mean everything.

                  This portfolio is the proof—not just of what I can build,
                  but of who I have built myself to be.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">My Interests & Goals</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg fade-in">
                  <h4 className="font-medium text-gray-800 mb-2">Area of Interest</h4>
                  <p className="text-gray-600 mb-4">
                    My interests live at the crossroads of design and technology—where creativity meets structure, and where user experience becomes the bridge between people and the digital world. As a BSIT student with a designer's mindset, I am drawn to spaces where I can build things that are not only functional but also intuitive, beautiful, and human-centered.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li>
                      <strong>User Experience (UX) & User Interface (UI) Design:</strong>
                      At the heart of my work is a fascination with how people interact with technology. I am deeply interested in UX and UI design—the art and science of crafting digital experiences that feel effortless. I love the challenge of taking complex systems and distilling them into interfaces that users can navigate with ease and even joy. Every button placement, every micro-interaction, every color choice matters to me because I believe good design is invisible—it simply works.
                    </li>
                    <li>
                      <strong>Front-End Development & Interactive Design:</strong>
                      I am equally passionate about front-end development, where my designs come to life through code. Bringing a static wireframe into a responsive, interactive experience is where I find the most satisfaction. I enjoy working with HTML, CSS, JavaScript, and modern frameworks to build interfaces that are not only visually compelling but also performant and accessible. For me, design does not stop at the mockup—it lives in the code.
                    </li>
                    <li>
                      <strong>Branding & Visual Identity:</strong>
                      Growing up as an only child, I developed a keen eye for detail and a deep appreciation for consistency—qualities that draw me to branding and visual identity design. I am fascinated by how typography, color theory, and composition come together to tell a story and shape perception. Whether it is designing a logo, creating a style guide, or building a cohesive visual system, I love the discipline of making every element intentional.
                    </li>
                    <li>
                      <strong>Design Systems & Scalable Solutions:</strong>
                      As I progress in my IT journey, I have become increasingly interested in design systems—the frameworks that allow for consistency and scalability across digital products. I see design systems as the ultimate intersection of my skills: they require the structure of a developer, the eye of a designer, and the foresight of a systems thinker. Building something that can grow, adapt, and serve many users over time resonates deeply with me, perhaps because it mirrors the way I approach my own life: with intention, independence, and a long-term view.
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg fade-in">
                  <h4 className="font-medium text-gray-800 mb-2">Future Goals</h4>
                  <p className="text-gray-600">
                    I aim to master UI/UX design and front-end development—becoming proficient in tools like Figma, Adobe Creative Suite, and React—while expanding my portfolio through freelance projects and securing an internship to gain real-world experience alongside industry professionals. Long-term, I envision myself working as a UX/UI designer and front-end developer in a creative agency or tech company, where I can craft meaningful digital experiences that balance beauty with functionality. Ultimately, I aspire to lead design projects, mentor others, and build something of my own—whether as a freelancer or a creative director—creating work that reflects the discipline, independence, and quiet purpose that being an only child has instilled in me.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const [skillBarsAnimated, setSkillBarsAnimated] = useState(false);

  useEffect(() => {
    const skillBarObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillBarsAnimated) {
          setSkillBarsAnimated(true);
          skillBarObserver.disconnect();
        }
      });
    }, { threshold: 0.5 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) skillBarObserver.observe(skillsSection);
    return () => skillBarObserver.disconnect();
  }, [skillBarsAnimated]);

  const skills = [
    { name: 'HTML5', percent: 45, color: 'bg-[#92828D]' },
    { name: 'CSS3', percent: 45, color: 'bg-[#ADAABF]' },
    { name: 'PHP', percent: 45, color: 'bg-[#CEB5A7]' },
    { name: 'Java', percent: 45, color: 'bg-[#EBFBF]' },
    { name: 'TypeScript', percent: 25, color: 'bg-[#EAF7CF]' }
  ];

  const tools = [
    { name: 'React JS', icon: '⚛️' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'Adobe XD', icon: '🖌️' },
    { name: 'Figma', icon: '✏️' },
    { name: 'GitHub', icon: '🐙' }
  ];

  return (
    <section id="skills" className="py-16 bg-gray-50 relative">

      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">My Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 pb-2 border-b-2 border-[#ADAABF] inline-block">
              Programming Languages
            </h3>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-gray-700">{skill.name}</span>
                    <span className="text-gray-600">{skill.percent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`${skill.color} h-2.5 rounded-full skill-bar`}
                      style={{
                        width: skillBarsAnimated ? `${skill.percent}%` : '0%',
                        '--skill-percent': `${skill.percent}%`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 pb-2 border-b-2 border-[#ADAABF] inline-block">
              Tools & Frameworks
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {tools.map((tool) => (
                <div key={tool.name} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 fade-in flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-2">{tool.icon}</div>
                  <h4 className="font-bold text-[#ADAABF] text-sm">{tool.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'SomaSphere',
      description: 'A comprehensive mental health support platform featuring an intuitive UI/UX design that connects individuals with mental health concerns to professional counselors. The design emphasizes accessibility, secure communication interfaces, and therapeutic resource management with a focus on user-centered experience.',
      role: 'Designer',
      image: '/src/assets/landing page.png',
      tags: [
        { name: 'React Native', color: 'bg-[#ADAABF] text-[#92828D]' },
        { name: 'Firebase', color: 'bg-red-100 text-red-800' },
        { name: 'Typescript', color: 'bg-indigo-100 text-indigo-800' }
      ]
    }
  ];

  return (
    <section id="projects" className="py-16 bg-white relative">

      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">My Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 project-card fade-in"
            >
              <img
                src={project.image}
                alt={`${project.title} Screenshot`}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                <p className="text-sm text-[#ADAABF] font-medium mb-2">Role: {project.role}</p>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className={`${tag.color} text-xs px-2 py-1 rounded`}>
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reflection = () => {
  const reflections = [
    {
      question: 'What technologies did you use and why?',
      answer: 'For this portfolio, I used HTML5, CSS3, React JS, and Tailwind CSS. HTML5 provides the semantic structure for accessibility and SEO. CSS3 enables modern styling with animations and responsive layouts. React JS powers the component-based architecture for reusability and state management. Tailwind CSS accelerates development with utility-first classes that ensure consistency across the design. I chose these technologies because they represent modern web development best practices and align with my focus on UI/UX design and front-end development.'
    },
    {
      question: 'Which parts of the portfolio were easiest for you?',
      answer: 'The layout and styling sections were the easiest since I have experience with CSS and responsive design principles. Creating the navigation system, implementing the gradient header, and arranging content sections came naturally. Working with Tailwind CSS made it straightforward to apply consistent spacing, colors, and typography throughout the portfolio without writing extensive custom CSS.'
    },
    {
      question: 'Which parts were most challenging?',
      answer: 'The most challenging part was achieving the perfect balance between visual appeal and performance while maintaining responsiveness across all device sizes. Positioning elements like the Barney image, profile picture, and text content in a harmonious layout required careful adjustment of flexbox properties and spacing. Additionally, ensuring smooth scrolling navigation and creating engaging animations like the fade-in effects demanded attention to detail and multiple iterations.'
    },
    {
      question: 'What technologies are you most interested in learning?',
      answer: 'I am most interested in deepening my expertise in advanced React patterns, TypeScript for type-safe code, and modern CSS frameworks like Tailwind CSS at a professional level. I want to master Figma and Adobe XD for comprehensive UI/UX design workflows, learn animation libraries like Framer Motion for richer interactions, and explore backend integration with Node.js and databases. I am also eager to learn about design systems, accessibility standards (WCAG), and performance optimization techniques.'
    },
    {
      question: 'What kind of applications do you want to build in the future?',
      answer: 'In the future, I want to build applications that create meaningful digital experiences—particularly platforms that enhance education, productivity, and accessibility. I aspire to develop user-centered web applications with intuitive interfaces that solve real problems, whether for businesses, educators, or underserved communities. My goal is to create scalable, beautiful products that combine technical excellence with thoughtful design, ultimately making technology more human and accessible to everyone.'
    }
  ];

  return (
    <section id="reflection" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Reflection</h2>

        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
          <div className="space-y-8">
            {reflections.map((item, index) => (
              <div key={index} className="fade-in">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';

      sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.pageYOffset >= (sectionTop - 100)) {
          current = section.getAttribute('id');
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-gradient-to-r from-[#92828D] to-[#ADAABF] text-white p-4 sticky top-0 z-10 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-xl font-bold">My Portfolio</div>
          <ul className="flex space-x-6">
            {['home', 'about', 'skills', 'projects', 'reflection'].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  onClick={(e) => scrollToSection(e, section)}
                  className={`hover:text-blue-200 transition capitalize ${activeSection === section ? 'text-yellow-300' : ''}`}
                >
                  {section}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <Home />
      <About />
      <Skills />
      <Projects />
      <Reflection />

      <footer className="bg-[#92828D] text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="mb-4">Keneth Jay T. Mejias- 3A</p>
          <div className="flex justify-center space-x-6">
            <a href="https://github.com/grachampagne" target="_blank" rel="noopener noreferrer" className="hover:text-[#ADAABF] transition">GitHub</a>
            <a href="mailto:kenethjay289@gmail.com" className="hover:text-[#ADAABF] transition">Email</a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-6 right-6 z-50">
        {showMessage && !isChatOpen && (
          <></>
        )}

        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-[#92828D] hover:bg-[#ADAABF] text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"></path>
          </svg>
        </button>

        {isChatOpen && (
          <div className="absolute bottom-20 right-0 bg-white rounded-lg shadow-xl w-80 overflow-hidden border-2 border-[#92828D]">
            <div className="bg-[#92828D] text-white p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Contact Me</h3>
                <p className="text-xs text-[#CEB5A7]">Let's chat!</p>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-white hover:text-[#CEB5A7] transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-4 h-64 overflow-y-auto bg-gray-50">
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-[#EAF7CF] rounded-lg rounded-tl-none p-3 max-w-xs">
                    <p className="text-sm text-gray-800">Hello! I'm Keneth, a passionate developer 💻</p>
                  </div>
                </div>

                <div className="flex items-start justify-end">
                  <div className="bg-[#92828D] text-white rounded-lg rounded-tr-none p-3 max-w-xs ml-auto">
                    <p className="text-sm">I specialize in frontend development and UI/UX design!</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#EAF7CF] rounded-lg rounded-tl-none p-3 max-w-xs">
                    <p className="text-sm text-gray-800">Have a project in mind? Let's work together! 🚀</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#EBFBF] rounded-lg rounded-tl-none p-3 max-w-xs">
                    <p className="text-sm text-gray-800 font-semibold">Quick Contact Options:</p>
                    <ul className="text-xs text-gray-700 mt-2 space-y-1">
                      <li>📧 kenethjay289@gmail.com</li>
                      <li>📍 Mamburao, Occidental Mindoro</li>
                      <li>💼 Available for opportunities</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-white border-t border-gray-200">
              <a
                href="mailto:kenethjay289@gmail.com"
                className="block w-full bg-[#92828D] hover:bg-[#ADAABF] text-white text-center py-2 rounded-lg transition-colors duration-300 font-medium"
              >
                Send Email to kenethjay289@gmail.com
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
