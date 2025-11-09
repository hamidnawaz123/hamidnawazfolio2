import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: "var(--gradient-hero)",
      }}
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-40 h-40 rounded-full glass neu-shadow overflow-hidden border-4 border-white/50">
                <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-5xl font-bold">
                  HN
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full border-4 border-background flex items-center justify-center">
                <span className="text-xs font-bold text-white">✓</span>
              </div>
            </div>
          </div>

          {/* Hero Text */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-foreground">Hi, I'm </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Hamid Nawaz
            </span>
          </h1>

          <p className="text-2xl md:text-3xl text-muted-foreground mb-4 font-medium">
            Electrical Engineer | Machine Learning Specialist
          </p>

          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Bridging the gap between electrical engineering and artificial intelligence with{" "}
            <span className="text-primary font-semibold">5+ years of field experience</span> and{" "}
            <span className="text-accent font-semibold">expertise in ML & Big Data</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => scrollToSection("projects")}
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-smooth shadow-xl text-lg px-8 py-6 group"
            >
              View Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="glass hover:bg-white/50 transition-smooth text-lg px-8 py-6 border-2"
              onClick={() => {
                // 📝 UPDATE: Replace "/resume.pdf" with your actual resume file path
                // Place your resume PDF in the public folder and update the path below
                const resumeUrl = "/resume.pdf"; // Example: "/resume.pdf" or "/documents/Hamid_Nawaz_Resume.pdf"
                const link = document.createElement("a");
                link.href = resumeUrl;
                link.download = "Hamid_Nawaz_Resume.pdf";
                link.click();
              }}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { number: "5+", label: "Years Experience" },
              { number: "4", label: "Years Teaching" },
              { number: "10+", label: "Projects" },
              { number: "3", label: "Organizations" },
            ].map((stat, index) => (
              <div key={index} className="glass neu-shadow rounded-2xl p-6 transition-smooth hover:scale-105">
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
