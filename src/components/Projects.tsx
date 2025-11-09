import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

// 📝 UPDATE: Replace "#" with your actual project URLs
// viewUrl: Live demo URL (e.g., "https://your-project-demo.vercel.app")
// codeUrl: GitHub repository URL (e.g., "https://github.com/hamid-nawaz/project-name")
const projects = [
  {
    title: "ML Pipeline for Predictive Maintenance",
    description: "Developed machine learning models to predict equipment failures in electrical systems, reducing downtime by 35%.",
    tech: ["Python", "TensorFlow", "Scikit-learn", "Pandas"],
    metrics: "35% reduction in downtime",
    viewUrl: "#", // Update with: "https://your-demo-link.com"
    codeUrl: "#", // Update with: "https://github.com/hamid-nawaz/predictive-maintenance"
  },
  {
    title: "Smart Grid Optimization System",
    description: "Designed and implemented intelligent load balancing system for power distribution networks using AI algorithms.",
    tech: ["Python", "Deep Learning", "IoT", "MQTT"],
    metrics: "20% energy efficiency improvement",
    viewUrl: "#", // Update with: "https://your-demo-link.com"
    codeUrl: "#", // Update with: "https://github.com/hamid-nawaz/smart-grid"
  },
  {
    title: "Generative AI for Technical Documentation",
    description: "Built an AI-powered system to automatically generate technical documentation from engineering diagrams and specifications.",
    tech: ["GPT-4", "LangChain", "React", "FastAPI"],
    metrics: "60% time savings",
    viewUrl: "#", // Update with: "https://your-demo-link.com"
    codeUrl: "#", // Update with: "https://github.com/hamid-nawaz/gen-ai-docs"
  },
  {
    title: "Big Data Analytics Dashboard",
    description: "Created real-time analytics dashboard for monitoring and analyzing large-scale industrial sensor data.",
    tech: ["Apache Spark", "Kafka", "React", "PostgreSQL"],
    metrics: "Processing 1M+ records/day",
    viewUrl: "#", // Update with: "https://your-demo-link.com"
    codeUrl: "#", // Update with: "https://github.com/hamid-nawaz/analytics-dashboard"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative solutions at the intersection of electrical engineering and machine learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass neu-shadow rounded-3xl p-8 transition-smooth hover:scale-105 hover:shadow-2xl group"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
                  {project.metrics}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="glass hover:bg-white/50"
                  onClick={() => project.viewUrl && project.viewUrl !== "#" && window.open(project.viewUrl, "_blank")}
                  disabled={project.viewUrl === "#"}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="glass hover:bg-white/50"
                  onClick={() => project.codeUrl && project.codeUrl !== "#" && window.open(project.codeUrl, "_blank")}
                  disabled={project.codeUrl === "#"}
                >
                  <Github className="h-4 w-4 mr-2" />
                  Code
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
