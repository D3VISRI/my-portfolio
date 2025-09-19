import { useState, useEffect } from 'react'
import './App.css'
import ThemeToggle from './components/ThemeToggle'
import MobileNav from './components/MobileNav'

// Icons
const GitHubIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedInIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const EmailIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const TerminalIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" {...props}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" x2="20" y1="19" y2="19" />
  </svg>
)

const CloudIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" {...props}>
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
  </svg>
)

// Components
const Button = ({ children, variant = "default", className = "", href, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all focus-visible:ring-3 focus-visible:ring-opacity-50 active:scale-[0.98] whitespace-nowrap"
  
  const variants = {
    default: "bg-gradient-to-b from-zinc-700 to-zinc-800 text-white hover:to-zinc-700 shadow-sm h-10 px-6",
    outline: "border border-zinc-200 bg-transparent hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 h-10 px-6",
    ghost: "hover:bg-zinc-100 dark:hover:bg-zinc-800",
    link: "text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

// Logo component removed as requested

function App() {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const isScrolled = scrollY > 50;

  return (
    <div className="font-sans bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 selection:bg-emerald-500/30 selection:text-emerald-950 dark:selection:text-emerald-50">
      {/* Header */}
      <header className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${isScrolled ? 'shadow-md dark:shadow-zinc-900/50' : ''}`}>
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 border-b border-zinc-100 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
          <div className="flex items-center">
            <a href="#" className="font-semibold text-lg hover:text-emerald-600 dark:hover:text-emerald-400">DSP</a>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm hover:text-emerald-600 dark:hover:text-emerald-400">About</a>
            <a href="#projects" className="text-sm hover:text-emerald-600 dark:hover:text-emerald-400">Projects</a>
            <a href="#blog" className="text-sm hover:text-emerald-600 dark:hover:text-emerald-400">Blog</a>
            <a href="#contact" className="text-sm hover:text-emerald-600 dark:hover:text-emerald-400">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden md:block">
              <Button href="https://github.com/devsp" variant="ghost" className="size-9 p-0 rounded-full">
                <GitHubIcon />
                <span className="sr-only">GitHub</span>
              </Button>
            </div>
            <div className="hidden md:block">
              <Button href="https://www.linkedin.com/in/devi-sri-prasad/" target="_blank" rel="noreferrer" variant="ghost" className="size-9 p-0 rounded-full">
                <LinkedInIcon />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </div>
            <MobileNav />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto max-w-5xl px-4 pt-20 pb-16 sm:pt-32 sm:pb-24 md:pt-40 md:pb-32">
          <div className="flex flex-col items-start gap-5 sm:gap-6">
            <div className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span>Available for new opportunities</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">Devi Sri Prasad</h1>
            <p className="max-w-2xl text-lg sm:text-xl text-zinc-600 dark:text-zinc-400">
              Aspiring DevOps Engineer & Full-Stack Developer with expertise in cloud infrastructure, containerization, and application development.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Button href="mailto:devisreeprasad04@gmail.com" className="text-xs sm:text-sm bg-gradient-to-b from-emerald-500 to-emerald-600 hover:to-emerald-500">
                <EmailIcon />
                Contact Me
              </Button>
              <Button href="https://www.linkedin.com/in/devi-sri-prasad/" target="_blank" rel="noreferrer" variant="outline" className="text-xs sm:text-sm">
                <LinkedInIcon />
                LinkedIn
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-zinc-100 dark:border-zinc-800 py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-8 sm:gap-12 md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 sm:mb-6">About Me</h2>
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <TerminalIcon />
                  <span>DevOps Engineer</span>
                </div>
                <div className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <CloudIcon />
                  <span>Cloud Specialist</span>
                </div>
              </div>
            </div>
            <div className="space-y-6 text-zinc-600 dark:text-zinc-400">
              <p>
                I am an aspiring DevOps Engineer and Full-Stack Developer with hands-on
                experience in Azure Cloud, Docker, Kubernetes, CI/CD pipelines, and scripting
                in Python and Bash.
              </p>
              <p>
                Passionate about automating deployments, securing systems,
                and building scalable applications. I focus on creating efficient infrastructure
                that enables seamless development and deployment workflows.
              </p>
              <div className="pt-4">
                <h3 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-white">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {['Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Python', 'Bash', 'Git', 'DevSecOps', 'React'].map((skill) => (
                    <span key={skill} className="inline-flex items-center rounded-full border border-zinc-200 px-3 py-1 text-sm dark:border-zinc-800">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-b border-zinc-100 dark:border-zinc-800 py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8 sm:mb-12">Projects</h2>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            <div className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 flex items-center justify-between">
                <div className="size-12 flex items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="10" x="3" y="3" rx="1" />
                    <circle cx="12" cy="17" r="1" />
                    <path d="M12 13v3" />
                  </svg>
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-block size-2 rounded-full bg-emerald-500"></span>
                  <span>Azure</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">End to End CI/CD Pipeline Implementation</h3>
              <p className="mb-6 text-zinc-600 dark:text-zinc-400">
                Built a CI/CD pipeline for a microservices application with Python, .NET, and Java,
                deployed on Azure Kubernetes Service (AKS) using ArgoCD. Implemented GitOps for seamless deployment.
              </p>
              <div className="flex flex-wrap gap-2">
                {['AKS', 'ArgoCD', 'GitOps', 'Microservices'].map((tag) => (
                  <span key={tag} className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs dark:bg-zinc-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 flex items-center justify-between">
                <div className="size-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                    <path d="m15 9-6 6" />
                    <path d="m9 9 6 6" />
                  </svg>
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-block size-2 rounded-full bg-blue-500"></span>
                  <span>Security</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">DevSecOps – Secrets Management on AKS</h3>
              <p className="mb-6 text-zinc-600 dark:text-zinc-400">
                Secured sensitive information on Kubernetes clusters using Azure Vault integrated with AKS
                and Terraform. Gained expertise in cloud security and secrets management.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Azure Vault', 'Terraform', 'AKS', 'DevSecOps'].map((tag) => (
                  <span key={tag} className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs dark:bg-zinc-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="border-b border-zinc-100 dark:border-zinc-800 py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8 sm:mb-12">Blog</h2>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            <a 
              href="https://medium.com/@devisri04/docker-networking-port-binding-2094a2d1ca46" 
              target="_blank" 
              rel="noreferrer" 
              className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <div className="size-full flex items-center justify-center text-zinc-400 dark:text-zinc-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 22h16a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M2 15h10" />
                    <path d="m9 18 3-3-3-3" />
                  </svg>
                </div>
              </div>
              <time className="text-sm text-zinc-500 dark:text-zinc-400">June 5, 2025</time>
              <h3 className="mt-2 text-xl font-semibold group-hover:text-emerald-600 dark:group-hover:text-emerald-400">Docker Networking & Port Binding</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                A beginner-friendly explanation of how Docker handles networking and port binding.
              </p>
              <div className="mt-4 flex items-center text-emerald-600 dark:text-emerald-400">
                <span>Read Article</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-8 sm:gap-12 md:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">Get in Touch</h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8">
                Feel free to reach out for collaborations or opportunities. I'm always open to discussing new projects and ideas.
              </p>
              <div className="space-y-4">
                <a href="mailto:devisreeprasad04@gmail.com" className="flex items-center gap-3 text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
                  <EmailIcon />
                  <span>devisreeprasad04@gmail.com</span>
                </a>
                <a href="https://www.linkedin.com/in/devi-sri-prasad/" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
                  <LinkedInIcon />
                  <span>linkedin.com/in/devi-sri-prasad</span>
                </a>
                <a href="https://github.com/devsp" className="flex items-center gap-3 text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
                  <GitHubIcon />
                  <span>github.com/devsp</span>
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                    <input 
                      id="name" 
                      type="text" 
                      placeholder="Your name" 
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <input 
                      id="email" 
                      type="email" 
                      placeholder="Your email" 
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <textarea 
                    id="message" 
                    placeholder="Your message" 
                    rows="4" 
                    className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
                  ></textarea>
                </div>
                <Button className="w-full bg-gradient-to-b from-emerald-500 to-emerald-600 hover:to-emerald-500">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-8 sm:py-10 md:py-12 dark:border-zinc-800">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-6">
            <div>
              <span className="text-sm font-medium">© 2025 Devi Sri Prasad. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                <GitHubIcon className="size-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/devi-sri-prasad/" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                <LinkedInIcon className="size-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
