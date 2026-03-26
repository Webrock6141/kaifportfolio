import React, { useState, useEffect } from 'react';
import { Briefcase } from "lucide-react";

export function ExperienceIcon() {
    return (
        <div className="flex items-center gap-2 text-gray-800">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <span className="font-medium">Experience</span>
        </div>
    );
}







// Inline SVGs for sleek icons (simulating Lucide/Phosphor)
const Icons = {
    // Icon components for navigation and social links
    Code: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
    ),
    User: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
    ),
    Briefcase: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
    ),
    MessageCircle: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    ),
    Github: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.4 5.4 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 4c0 0-1.03-.35-3.41 1.15A10 10 0 0 0 12 5.61a10 10 0 0 0-3.3-1.46c-2.38-1.5-3.41-1.15-3.41-1.15A5.07 5.07 0 0 0 4.09 4c-.32 1.09-.3 2.29.13 3.36a5.4 5.4 0 0 0 1.66 4.67c0 5.25 3.3 6.44 6.44 7a3.37 3.37 0 0 0-.94 2.61V22"></path></svg>
    ),
    Linkedin: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 0-6 6v7H6v-7a6 6 0 0 1 6-6h2a2 2 0 0 1 2 2v3h4V14a6 6 0 0 0-6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
    ),
    Mail: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><path d="M22 6l-10 7L2 6"></path></svg>
    )
};

// Helper component for the typing effect in the Hero section
const TypingEffect = ({ words, speed = 150, delay = 1000 }) => {
    const [currentText, setCurrentText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleTyping = () => {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                // Deleting phase
                setCurrentText(currentWord.substring(0, charIndex - 1));
                setCharIndex(charIndex - 1);
                if (charIndex === 0) {
                    setIsDeleting(false);
                    setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
                }
            } else {
                // Typing phase
                setCurrentText(currentWord.substring(0, charIndex + 1));
                setCharIndex(charIndex + 1);
                if (charIndex === currentWord.length) {
                    setTimeout(() => setIsDeleting(true), delay);
                }
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);
        return () => clearTimeout(timer);
    }, [charIndex, isDeleting, wordIndex, words, speed, delay]);

    return (
        // The border-r-4 and animate-pulse simulates the blinking cursor
        <span className="font-mono text-cyan-400 border-r-4 border-cyan-400 animate-pulse transition duration-150">
            {currentText}
        </span>
    );
};

// Contact Form Component
const ContactForm = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState({ loading: false, success: "", error: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.message) {
            setStatus({ ...status, error: "All fields are required." });
            return;
        }

        setStatus({ loading: true, success: "", error: "" });

        try {
  const res = await fetch("http://localhost:5000/api/contact/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  const data = await res.json();

  if (res.ok) {
    setStatus({ loading: false, success: data.success, error: "" });
    setForm({ name: "", email: "", message: "" });
  } else {
    setStatus({ loading: false, success: "", error: data.error || "Something went wrong." });
  }
} catch (err) {
  console.error(err);
  setStatus({ loading: false, success: "", error: "Failed to send message." });
}

    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
                <label className="block text-gray-400 mb-2" htmlFor="name">Name</label>
                <input
                    id="name"
                    type="text"
                    className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 border border-gray-700 focus:outline-none focus:border-cyan-500"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                />
            </div>
            <div>
                <label className="block text-gray-400 mb-2" htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 border border-gray-700 focus:outline-none focus:border-cyan-500"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                />
            </div>
            <div>
                <label className="block text-gray-400 mb-2" htmlFor="message">Message</label>
                <textarea
                    id="message"
                    className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 border border-gray-700 focus:outline-none focus:border-cyan-500"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    required
                />
            </div>
            {status.error && <p className="text-red-400">{status.error}</p>}
            {status.success && <p className="text-green-400">{status.success}</p>}
            <button
                type="submit"
                className="w-full py-3 rounded-lg bg-cyan-500 text-gray-900 font-bold hover:bg-cyan-400 transition duration-300"
                disabled={status.loading}
            >
                {status.loading ? "Sending..." : "Send Message"}
            </button>
        </form>
    );
};



// --- Main App Component ---
const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const skillsList = [
        { name: "React", icon: Icons.Code, color: "text-blue-400" },
        { name: "Tailwind CSS", icon: Icons.Code, color: "text-cyan-400" },
        { name: "TypeScript", icon: Icons.Code, color: "text-indigo-400" },
        { name: "Node.js", icon: Icons.Code, color: "text-green-400" },
        { name: "MongoDB", icon: Icons.Code, color: "text-lime-400" },
        { name: "Next.js", icon: Icons.Code, color: "text-gray-400" },
    ];

    const projectsList = [
        { title: "E-Commerce Dashboard", tech: ["React", "Redux", "Tailwind"], desc: "A modern, highly-responsive administrative dashboard built for real-time data visualization." },
        { title: "Bank Software", tech: ["React.Js", "Frontend", "Web"], desc: "Developed a secure banking application with low-latency performance, multi-user authentication, and persistent real-time messaging for seamless communication." },
        { title: "Portfolio Generator", tech: ["Next.js", "Firebase", "TypeScript"], desc: "A SaaS tool to quickly generate stylish, responsive developer portfolios from simple input." },
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-inter">
            {/* Custom Styles for Glassmorphism and Gradient Text */}
            <style>
                {`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                
                body {
                    font-family: 'Inter', sans-serif;
                }

                .glass-card {
                    background-color: rgba(30, 41, 59, 0.5); /* slate-800 with transparency */
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08);
                }

                /* This creates the neon green/cyan gradient text effect */
                .gradient-text {
                    background-image: linear-gradient(to right, #4ade80, #22d3ee); /* Green to Cyan */
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-fill-color: transparent;
                }
                
                /* Simple keyframes for the pulsing background blobs */
                @keyframes blob {
                    0% {
                        transform: translate(0px, 0px) scale(1);
                    }
                    33% {
                        transform: translate(30px, -50px) scale(1.1);
                    }
                    66% {
                        transform: translate(-20px, 20px) scale(0.9);
                    }
                    100% {
                        transform: translate(0px, 0px) scale(1);
                    }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                `}
            </style>

            {/* Navbar (Sticky, Blurred Background) */}
            <header className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md shadow-lg border-b border-gray-800">
                <div className="container mx-auto max-w-7xl flex justify-between items-center px-6 py-4">
                    <a href="#" className="text-3xl font-extrabold gradient-text rounded-lg">MKM. Devalapur</a>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex space-x-8 text-lg font-medium">
                        <a href="#" className="hover:text-cyan-400 transition duration-300">Home</a>
                        <a href="#exp" className="hover:text-cyan-400 transition duration-300 flex items-center"> <Briefcase className="w-5 h-5 mr-1" /> Experience</a>
                        <a href="#about" className="hover:text-cyan-400 transition duration-300 flex items-center"><Icons.User className="w-5 h-5 mr-1" /> About</a>
                        <a href="#skills" className="hover:text-cyan-400 transition duration-300 flex items-center"><Icons.Code className="w-5 h-5 mr-1" /> Skills</a>
                        <a href="#projects" className="hover:text-cyan-400 transition duration-300 flex items-center"><Icons.Briefcase className="w-5 h-5 mr-1" /> Projects</a>
                        <a href="#contact" className="hover:text-cyan-400 transition duration-300 flex items-center"><Icons.MessageCircle className="w-5 h-5 mr-1" /> Contact</a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-100 p-2 rounded-lg hover:bg-gray-800"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className="md:hidden bg-gray-900/95 border-t border-gray-800">
                        <nav className="flex flex-col space-y-2 p-4 text-lg">
                            <a href="#" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-lg hover:bg-gray-800 transition duration-300">Home</a>
                            <a href="#about" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-lg hover:bg-gray-800 transition duration-300">About</a>
                            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-lg hover:bg-gray-800 transition duration-300">Skills</a>
                            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-lg hover:bg-gray-800 transition duration-300">Projects</a>
                            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-lg hover:bg-gray-800 transition duration-300">Contact</a>
                        </nav>
                    </div>
                )}
            </header>

            <main className="container mx-auto max-w-7xl px-6">

                {/* Hero Section (Modern, Bold Typography, Typing Effect) */}
                <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-center py-20 relative overflow-hidden">
                    <div className="md:w-3/5 text-center md:text-left mb-12 md:mb-0 relative z-10">
                        <p className="text-xl text-gray-400 mb-4">Hello, I'm</p>
                        <h1 className="text-6xl md:text-8xl font-extrabold mb-4 leading-tight">
                            <span className="gradient-text">MohammadKaif</span>
                        </h1>
                        <h2 className="text-3xl md:text-4xl font-semibold mb-8 h-10">
                            A <TypingEffect
                                words={["Full-Stack Developer", "React Developer", "UI/UX Enthusiast", "Problem Solver"]}
                            />
                        </h2>
                        <p className="text-lg text-gray-300 max-w-lg mb-10 mx-auto md:mx-0">
                            I build modern, high-performance web applications using the latest technologies. Turning complex challenges into simple, elegant solutions is my passion.
                        </p>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a
                                href="#projects"
                                className="px-8 py-3 rounded-full text-lg font-bold bg-cyan-500 text-gray-900 hover:bg-cyan-400 transition duration-300 shadow-xl shadow-cyan-500/30 transform hover:scale-105"
                            >
                                View Projects
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-3 rounded-full text-lg font-bold border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/20 transition duration-300 transform hover:scale-105"
                            >
                                Get In Touch
                            </a>
                        </div>
                    </div>
                    <div className="md:w-2/5 flex justify-center relative">
                        {/* Abstract background shape/blob for visual interest */}
                        <div className="absolute w-64 h-64 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob top-0 left-1/4"></div>
                        <div className="absolute w-64 h-64 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000 bottom-0 right-1/4"></div>

                        {/* Profile Image with subtle border/glow */}
                        <img
                            src="./images/kaif.png"
                            alt="Developer Profile"
                            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl shadow-cyan-500/30 border-4 border-gray-700 relative z-10"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/1f2937/a1a1aa?text=Developer" }}
                        />
                    </div>
                </section>

                {/* About Section (Glass Card) */}
                <section id="about" className="py-20 border-t border-gray-800">
                    <h3 className="text-4xl font-bold text-center mb-16">
                        A Little <span className="gradient-text">About Me</span>
                    </h3>
                    <div className="max-w-4xl mx-auto text-center glass-card p-10 rounded-xl">
                        <p className="text-lg text-gray-300 leading-relaxed">
                            With 1.5+ years of experience, I excel in the MERN stack, delivering **end-to-end solutions** from robust backend APIs to engaging, pixel-perfect user interfaces. I believe in writing clean, scalable code and constantly exploring new tools to stay ahead of the curve. My core philosophy is to simplify complexity, creating seamless digital experiences that drive value. I'm currently focused on **Serverless Architecture** and **AI integration**.
                        </p>
                    </div>
                </section>

                {/* Experience Section */}
                <section id="exp" className="py-20 border-t border-gray-800 bg-gradient-to-b from-gray-950 to-gray-900">
                    <h3 className="text-4xl font-bold text-center mb-16 text-white">
                        A little <span className="gradient-text bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Experience</span>
                    </h3>

                    <div className="max-w-5xl mx-auto space-y-10">
                        {/* Summary Card */}
                        <div className="text-center glass-card bg-gray-800/40 border border-gray-700 p-8 rounded-2xl shadow-lg">
                            <p className="text-lg text-gray-300 leading-relaxed">
                                I have <span className="text-blue-400 font-semibold">1.5 years</span> of Industry Experience in software development, specializing in front-end engineering and React-based ecosystems.
                            </p>
                        </div>

                        {/* Experience Timeline */}
                        <div className="relative border-l border-gray-700 pl-8 mt-12">
                            {/* Experience Item */}
                            <div className="mb-10 ml-4">
                                <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.5 border border-gray-900"></div>
                                <h4 className="text-xl font-semibold text-white flex items-center gap-2">
                                    <span className="text-blue-400">Rachana Infotech</span>
                                    <span className="text-sm text-gray-400 font-normal">| Frontend Developer</span>
                                </h4>
                                <p className="text-gray-400 text-sm mb-2">September 2025 – Present</p>
                                <p className="text-gray-300 leading-relaxed">
                                    Working on modern UI development using React, Tailwind CSS, PHP and Bootstrap. Built multiple responsive banking and enterprise web interfaces with a focus on UX and performance.
                                </p>
                            </div>

                            {/* Experience Item */}
                            <div className="mb-10 ml-4">
                                <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-1.5 border border-gray-900"></div>
                                <h4 className="text-xl font-semibold text-white flex items-center gap-2">
                                    <span className="text-purple-400">DevPOLer</span>
                                    <span className="text-sm text-gray-400 font-normal">| Backend Developer</span>
                                </h4>
                                <p className="text-gray-400 text-sm mb-2">May 2025 – Present</p>
                                <p className="text-gray-300 leading-relaxed">
                                    Built and optimized backend services in Next.js, focusing on API performance, database integration, and data delivery for real-time dashboards.
                                </p>
                            </div>

                            {/* Experience Item */}
                            <div className="ml-4">
                                <div className="absolute w-3 h-3 bg-pink-500 rounded-full -left-1.5 border border-gray-900"></div>
                                <h4 className="text-xl font-semibold text-white flex items-center gap-2">
                                    <span className="text-pink-400">Hiddle</span>
                                    <span className="text-sm text-gray-400 font-normal">| Junior Software Developer</span>
                                </h4>
                                <p className="text-gray-400 text-sm mb-2">September 2023 – May 2024</p>
                                <p className="text-gray-300 leading-relaxed">
                                    Developed and deployed MERN stack applications, integrating backend APIs, managing databases, and implementing DevOps practices such as CI/CD, containerization, and cloud deployment.
                                </p>
                            </div>
                        </div>
                    </div>


                </section>
                {/* Skills Section (Grid with Glass Cards and Icons) */}
                <section id="skills" className="py-20 border-t border-gray-800">
                    <h3 className="text-4xl font-bold text-center mb-16">
                        My <span className="gradient-text">Toolbox</span>
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                        {skillsList.map((skill) => (
                            <div
                                key={skill.name}
                                className="glass-card p-6 rounded-xl flex flex-col items-center text-center transition duration-300 hover:scale-105 hover:shadow-cyan-500/20 shadow-xl"
                            >
                                <skill.icon className={`w-8 h-8 mb-3 ${skill.color}`} />
                                <p className="font-semibold text-lg text-gray-200">{skill.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Projects Section (Modern Card Design) */}
                <section id="projects" className="py-20 border-t border-gray-800">
                    <h3 className="text-4xl font-bold text-center mb-16">
                        Recent <span className="gradient-text">Work</span>
                    </h3>
                    <div className="grid md:grid-cols-3 gap-10">
                        {projectsList.map((project, index) => (
                            <div
                                key={index}
                                className="glass-card p-6 rounded-xl flex flex-col transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/30"
                            >
                                <img
                                    src={`https://placehold.co/600x400/1e293b/94a3b8?text=${project.title.replace(/\s/g, '+')}`}
                                    alt={project.title}
                                    className="w-full h-48 object-cover rounded-lg mb-4 border border-gray-700"
                                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x400/1e293b/94a3b8?text=Project+${index + 1}` }}
                                />
                                <h4 className="text-2xl font-bold mb-2 text-cyan-400">{project.title}</h4>
                                <p className="text-gray-400 mb-4 flex-grow">{project.desc}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-xs font-medium px-3 py-1 bg-gray-700 rounded-full text-cyan-300">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-auto flex space-x-3">
                                    <a
                                        href="https://reliable-crostata-3c383c.netlify.app/"
                                        className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition"
                                    >
                                        View Live &rarr;
                                    </a>
                                    <a href="https://github.com/Webrock6141/lokmanya_react_project"
                                        className="text-sm font-semibold text-gray-400 hover:text-gray-300 transition"
                                    >
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 📨 Contact Section */}
            <section id="contact" className="py-20 border-t border-gray-800">
                <h3 className="text-4xl font-bold text-center mb-16">
                    Ready to <span className="gradient-text">Collaborate?</span>
                </h3>
                <div className="max-w-2xl mx-auto glass-card p-8 rounded-xl">
                    <p className="text-center text-lg text-gray-300 mb-6">
                        I’m open to new roles, freelance projects, and collaborations. Drop me a message below 👇
                    </p>
                    <ContactForm />
                </div>
            </section>

            </main>

            {/* Footer */}
            <footer className="bg-gray-900 border-t border-gray-800 mt-16 py-8">
                <div className="container mx-auto max-w-7xl px-6 text-center">
                    <div className="flex justify-center space-x-6 mb-4">
                        <a href="#" aria-label="GitHub" className="text-gray-400 hover:text-cyan-400 transition duration-300">
                            <Icons.Github className="w-7 h-7" />
                        </a>
                        <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-cyan-400 transition duration-300">
                            <Icons.Linkedin className="w-7 h-7" />
                        </a>
                        <a href="mailto:john.doe@example.com" aria-label="Email" className="text-gray-400 hover:text-cyan-400 transition duration-300">
                            <Icons.Mail className="w-7 h-7" />
                        </a>
                    </div>
                    <p className="text-sm text-gray-500">
                        copyright. © 2025 Mohammadkaif M devalapur. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default App;
