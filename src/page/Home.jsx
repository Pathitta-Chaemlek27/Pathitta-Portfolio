// src/page/Home.jsx
import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Briefcase, GraduationCap, Phone } from "lucide-react";
import '../index.css'; 

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const Navbar = () => (
  <header className="sticky top-0 z-50 backdrop-blur-lg bg-[#ffedf6] border-b border-gray-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#home" className="font-extrabold text-2xl tracking-tight">Pathitta-Chaemlek<span className="text-gray-400">.Portfolio</span></a>
      <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
        {sections.map(sec => (
          <button key={sec.id} onClick={() => scrollTo(sec.id)} className="hover:text-black transition-colors">
            {sec.label}
          </button>
        ))} 
      </nav>
    </div>
  </header>
);

const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-28 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.6 }}
      className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-10 text-gray-800"
    >
      {title}
    </motion.h2>
    {children}
  </section>
);

const Hero = () => (
  <Section id="home" title="Welcome!">
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
          Hi, I’m Pathitta Chaemlek
        </h1>
        <p className="text-gray-600 mt-5 max-w-xl text-lg">
          ฉันสร้างประสบการณ์เว็บที่ทันสมัยและเข้าถึงได้โดยใช้ React, Tailwind CSS และเครื่องมือที่ทันสมัย
        </p>
      </div>
      <div className="bg-gray-100 rounded-3xl h-64 flex items-center justify-center overflow-hidden">
        <img src="https://scontent.fkdt1-1.fna.fbcdn.net/v/t1.15752-9/535703531_610084911960394_6316252137891674323_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=9f807c&_nc_ohc=TM3XhyQgIM0Q7kNvwEDZXTh&_nc_oc=AdnMNJMgaUkcUhnx5XsBgS9-QtPm7wiYPWWIlMRX7DyRkMmNogA4J_d8Fn2VobHbepK7quhulCk4AiZ1C0fnNVJI&_nc_zt=23&_nc_ht=scontent.fkdt1-1.fna&oh=03_Q7cD3AENcuHdhg44rLjstt8V9N08dK8UB848pZb6TidzV0fOeA&oe=68CECB3C" alt="Mark" className="h-full w-full object-fill" />
      </div>
    </div>
  </Section>
);

const About = () => (
  <Section id="about" title="About Me">
    <p className="text-gray-700 max-w-3xl">
      สวัสดีค่ะ! ฉันเป็นนักพัฒนาส่วนหน้าที่หลงใหลในการสร้างเว็บแอปพลิเคชันที่ใช้งานง่าย สวยงาม และตอบสนองได้ดี ฉันชอบที่จะเปลี่ยนไอเดียให้กลายเป็นประสบการณ์ออนไลน์ที่ผู้ใช้สามารถเข้าถึงได้อย่างราบรื่น ไม่ว่าคุณจะเข้าจากคอมพิวเตอร์หรือมือถืฉันมีความเชี่ยวชาญใน React, Tailwind CSS และเฟรมเวิร์ก JavaScript สมัยใหม่ต่าง ๆ ทำให้ฉันสามารถสร้างเว็บไซต์และเว็บแอปที่มีประสิทธิภาพ และมีความยืดหยุ่นสูงได้นอกจากนี้ ฉันยังชอบเรียนรู้เทคโนโลยีใหม่ ๆ และท้าทายตัวเองด้วยโปรเจกต์ที่ซับซ้อน เพื่อพัฒนาทักษะและทำให้ผลงานของฉันน่าสนใจมากขึ้นหากคุณกำลังมองหาใครสักคนที่รักการสร้างสรรค์เว็บแอปที่ทั้งสวยและใช้งานง่าย ก็ยินดีที่ได้รู้จักนะคะ! 💻✨
    </p>
  </Section>
);

const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        {[{ name: "HTML/CSS", value: 25 }, { name: "JavaScript", value: 20 }, { name: "React", value: 25 }, { name: "Tailwind CSS", value: 20 }].map(skill => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm font-medium">{skill.name} <span>{skill.value}%</span></div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className={`h-full bg-black rounded-full`} style={{ width: `${skill.value}%` }}></div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <h3 className="font-semibold mb-4">Tools & Technologies</h3>
        <div className="flex flex-wrap gap-2">
          {['Vite', 'Git', 'VS Code', 'Figma', 'Framer Motion', 'React Router'].map(tool => (
            <span key={tool} className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-xs">{tool}</span>
          ))}
        </div>
      </div>
    </div>
  </Section>
);

const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[{ title: 'nature-tourism', desc: 'built with React and Tailwind CSS.', tags: ['React', 'Tailwind'], link: 'https://nature-tourism-pathitta.onrender.com/', repo: '#' }
        ].map(p => (
          <div key={p.title} className="rounded-2xl shadow-sm border border-gray-200 bg-white/70 p-6 flex flex-col h-full">
            <img className="aspect-video rounded-xl bg-gray-100 grid place-items-center text-gray-400 text-sm" src="https://cdn.discordapp.com/attachments/1401940186983567410/1408122733019136100/28NatureTourism.png?ex=68a897fd&is=68a7467d&hm=37c454a21b45ec4aba3b443b3ae0f0626447cb9097bd5fa589bf7afb5e03b998&" alt="" />
            <h3 className="mt-4 font-semibold text-lg">{p.title}</h3>
            <p className="text-sm text-gray-600 mt-1 flex-1">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-xs">{t}</span>)}</div>
            <div className="mt-4 flex items-center gap-3 text-sm">
              <a href={p.link} className="inline-flex items-center gap-1 hover:underline"><ExternalLink size={16}/> Live</a>
            </div>
          </div>
        ))}
    </div>
  </Section>
);

const Experience = () => (
  <Section id="experience" title="Experience & Education">
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><Briefcase size={18}/> Experience</h3>
        <div>
          <div className="font-medium">UI Developer</div>
          <div className="text-gray-500">2022 – 2023</div>
          <p>Prototyped components and design systems using React.</p>
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><GraduationCap size={18}/> Education</h3>
        <div>
          <div className="font-medium">Higher Vocational Certificate (Information Systems)</div>
          <div className="text-gray-500">2025 – </div>
          <p>Coursework in web development, databases,</p>
        </div>
      </div>
    </div>
  </Section>
);

const Contact = () => (
  <Section id="contact" title="Contact">
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <h3 className="font-semibold mb-2">Let’s work together</h3>
        <p className="text-gray-600 mb-4">Tell me about your project or just say hi 👋</p>
        <form className="space-y-3" onSubmit={e => e.preventDefault()}>
          <div className="grid sm:grid-cols-2 gap-3">
            <input required placeholder="Your name" className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-black"/>
            <input type="email" required placeholder="Email" className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-black"/>
          </div>
          <input placeholder="Subject" className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-black"/>
          <textarea rows={5} placeholder="Message" className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-black"/>
          <button className="px-4 py-2 rounded-xl bg-black text-white">Send</button>
        </form>
      </div>
      <div>
        <h3 className="font-semibold mb-4">Reach me</h3>
        <ul className="space-y-3 text-sm text-gray-700">
          <li className="flex items-center gap-2"><Mail size={16}/> PathittaChaemlek@email.com</li>
          <li className="flex items-center gap-2"><Phone size={16}/> +66 000 000 000</li>
          <li className="flex items-center gap-2"><Github size={16}/> github.com/Pathitta-Chaemlek27</li>
        </ul>
      </div>
    </div>
  </Section>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer className="py-12 text-center text-sm text-gray-500 border-t bg-[#ffedf6]">© {new Date().getFullYear()} Pathitta-Chaemlek All rights reserved.</footer>
    </div>
  );
}
