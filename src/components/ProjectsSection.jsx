import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Weather Cloud Monitor",
    description: "A responsive weather application that displays real-time weather data including temperature, humidity, wind speed, and cloud cover. Features a clean, modern interface with search functionality.",
    image: "/projects/weather-preview.svg",
    tags: ["JavaScript", "Weather API", "Responsive Design", "Web App"],
    demoUrl: "https://mohammadnaeem44.github.io/Weather-website/",
    githubUrl: "https://github.com/mohammadnaeem44",
  },
  {
    id: 2,
    title: "Calculator App",
    description: "A fully functional calculator with a clean interface supporting basic arithmetic operations. Features include clear function, responsive design, and intuitive user experience.",
    image: "/projects/calculator-preview.svg",
    tags: ["JavaScript", "Calculator", "Web App", "UI/UX"],
    demoUrl: "https://mohammadnaeem44.github.io/Codealpha_Calculator/",
    githubUrl: "https://github.com/mohammadnaeem44",
  },
  {
    id: 3,
    title: "AI-Based Crop Disease Detection",
    description: "Mobile app for early plant disease detection using machine learning and Grad-CAM visualization. Tested EfficientNet B0, MobileNetV3+, Attention models.",
    image: "/projects/project3.png",
    tags: ["TensorFlow", "Computer Vision", "Mobile App", "Grad-CAM"],
    demoUrl: "#",
    githubUrl: "https://github.com/mohammadnaeem44",
  },
  {
    id: 4,
    title: "Diabetic Retinopathy Detection",
    description: "Deep learning-powered diagnostic system trained on retinal images. Capable of early-stage detection using CNNs with mobile deployment in mind.",
    image: "/projects/project1.png",
    tags: ["Deep Learning", "CNN", "Medical AI", "TensorFlow Lite"],
    demoUrl: "#",
    githubUrl: "https://github.com/mohammadnaeem44",
  },
  {
    id: 5,
    title: "3D Modeling Portfolio",
    description: "Over 2.5 years at Knight Studio as a 3D modeler for games. Specialized in Roblox asset creation using Blender and Substance Painter.",
    image: "/projects/project2.png",
    tags: ["Blender", "Substance Painter", "Roblox Studio", "3D Modeling"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "React Portfolio Websites",
    description: "Multiple portfolio and landing pages using Tailwind CSS, semantic HTML, and React components. Deployed using Vercel and Netlify.",
    image: "/projects/project3.png",
    tags: ["React", "Tailwind CSS", "Vercel", "Netlify"],
    demoUrl: "#",
    githubUrl: "https://github.com/mohammadnaeem44",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/mohammadnaeem44"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
