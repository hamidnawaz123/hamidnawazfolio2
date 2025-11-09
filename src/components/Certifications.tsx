import { Award, CheckCircle2 } from "lucide-react";

const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "Sindh Madressatul Islam University (SMIT)",
    status: "In Progress",
    year: "2024-2025",
  },
  {
    title: "Electrical Engineering Degree",
    issuer: "Accredited Engineering University",
    status: "Completed",
    year: "Graduated",
  },
  {
    title: "Professional Engineer (PE)",
    issuer: "Pakistan Engineering Council",
    status: "Certified",
    year: "Licensed",
  },
  {
    title: "Technical Instructor Certification",
    issuer: "KP-TEVTA",
    status: "Certified",
    year: "4 Years Active",
  },
];

const skills = {
  "Electrical Engineering": ["Power Systems", "Control Systems", "Industrial Automation", "Safety Standards", "Circuit Design"],
  "Machine Learning": ["TensorFlow", "PyTorch", "Scikit-learn", "Deep Learning", "Computer Vision", "NLP"],
  "Big Data": ["Apache Spark", "Kafka", "Data Pipelines", "ETL", "Analytics"],
  "Programming": ["Python", "MATLAB", "C++", "JavaScript", "SQL"],
  "Tools & Platforms": ["Git", "Docker", "Linux", "AWS", "React"],
};

const Certifications = () => {
  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional qualifications and technical expertise across multiple domains
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass neu-shadow rounded-2xl p-6 transition-smooth hover:scale-105 group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-primary to-accent group-hover:scale-110 transition-smooth">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-1">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{cert.issuer}</p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        cert.status === "Completed" || cert.status === "Certified"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {cert.status === "Completed" || cert.status === "Certified" ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : null}
                      {cert.status}
                    </span>
                    <span className="text-xs text-muted-foreground">• {cert.year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, skillList], index) => (
              <div key={index} className="glass neu-shadow rounded-2xl p-6">
                <h4 className="font-bold text-lg mb-4 text-primary">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
