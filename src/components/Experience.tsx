import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    role: "Machine Learning Student",
    organization: "Sindh Madressatul Islam University (SMIT)",
    duration: "Current",
    type: "education",
    achievements: [
      "Advanced coursework in ML algorithms and deep learning",
      "Focus on Generative AI and Big Data processing",
      "Hands-on projects in computer vision and NLP",
    ],
  },
  {
    role: "Instructor - Electrical Technology",
    organization: "KP-TEVTA",
    duration: "4 Years",
    type: "work",
    achievements: [
      "Trained 200+ students in electrical systems and automation",
      "Developed modern curriculum integrating IoT and smart systems",
      "Achieved 95% student satisfaction rating",
    ],
  },
  {
    role: "Electrical Engineer",
    organization: "KPOGCL (Khyber Pakhtunkhwa Oil & Gas Company)",
    duration: "2 Years",
    type: "work",
    achievements: [
      "Designed and maintained electrical systems for oil & gas facilities",
      "Implemented safety protocols reducing incidents by 40%",
      "Led team of 5 engineers on infrastructure projects",
    ],
  },
  {
    role: "Electrical Engineer",
    organization: "National Highway Authority Pakistan (Kohat Tunnel)",
    duration: "2 Years",
    type: "work",
    achievements: [
      "Managed electrical infrastructure for tunnel operations",
      "Supervised installation of lighting and ventilation systems",
      "Ensured compliance with international safety standards",
    ],
  },
  {
    role: "Electrical Engineering Intern",
    organization: "OGDCL (Oil & Gas Development Company) - Rig N-4",
    duration: "1 Year (Paid)",
    type: "work",
    achievements: [
      "Assisted in maintenance of drilling rig electrical systems",
      "Gained hands-on experience with industrial automation",
      "Contributed to equipment efficiency improvements",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            9+ years of combined experience in electrical engineering, teaching, and machine learning
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 ${
                  index % 2 === 0 ? "md:ml-auto md:pl-12" : "md:pr-12"
                } md:w-1/2`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-auto md:right-auto md:-translate-x-1/2 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-accent border-4 border-background z-10"></div>

                {/* Content Card */}
                <div className="ml-16 md:ml-0 glass neu-shadow rounded-2xl p-6 transition-smooth hover:scale-105">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
                      {exp.type === "work" ? (
                        <Briefcase className="h-5 w-5 text-white" />
                      ) : (
                        <GraduationCap className="h-5 w-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                      <p className="text-primary font-semibold">{exp.organization}</p>
                      <p className="text-sm text-muted-foreground mt-1">{exp.duration}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mt-4">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">▸</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
