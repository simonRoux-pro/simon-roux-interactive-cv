import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Code2 } from "lucide-react";

const experiences = [
  {
    period: "2021 - Présent",
    title: "Développeur Full Stack Senior",
    company: "Entreprise Tech",
    description: "Développement d'applications web et mobile avec React, Node.js et GCP. Architecture microservices et CI/CD.",
  },
  {
    period: "2019 - 2021",
    title: "Développeur Backend",
    company: "Startup Innovation",
    description: "Conception d'APIs RESTful avec Python et FastAPI. Gestion de bases de données PostgreSQL et MongoDB.",
  },
  {
    period: "2017 - 2019",
    title: "Développeur Junior",
    company: "Agence Digitale",
    description: "Développement front-end avec JavaScript et React. Intégration de maquettes et optimisation des performances.",
  },
];

const education = [
  {
    period: "2015 - 2017",
    title: "Master Informatique",
    institution: "Université",
    description: "Spécialisation en génie logiciel et systèmes distribués.",
  },
  {
    period: "2012 - 2015",
    title: "Licence Informatique",
    institution: "Université",
    description: "Formation fondamentale en algorithmique et programmation.",
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="apropos" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            À propos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mon Parcours</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Product Owner et Chef de Projet passionné, avec une solide expertise technique
            et une approche Agile éprouvée.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* About Me Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl p-8 shadow-card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">À propos de moi</h3>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Je suis Simon Roux, Product Owner et Chef de Projet avec une double casquette
                technique. Mon approche combine vision produit, méthodologies Agile et
                expertise développement pour mener les projets au succès.
              </p>
              <p>
                J'applique les principes Scrum au quotidien pour faciliter la collaboration 
                entre équipes, prioriser les fonctionnalités à forte valeur ajoutée et garantir
                la livraison continue de produits de qualité.
              </p>
              <p>
                Ma culture développeur me permet de comprendre les enjeux techniques,
                d'arbitrer efficacement et de maintenir un dialogue constructif
                avec les équipes de développement.
              </p>
            </div>
          </motion.div>

          {/* Experience & Education */}
          <div className="space-y-8">
            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Expérience</h3>
              </div>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-border">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                    <span className="text-sm text-primary font-medium">{exp.period}</span>
                    <h4 className="font-semibold mt-1">{exp.title}</h4>
                    <p className="text-sm text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-2">{exp.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-card rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Formation</h3>
              </div>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-border">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                    <span className="text-sm text-primary font-medium">{edu.period}</span>
                    <h4 className="font-semibold mt-1">{edu.title}</h4>
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
