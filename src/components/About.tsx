import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Code2 } from "lucide-react";

const experiences = [
  {
    period: "2026 - Aujourd'hui",
    title: "Product Owner / Chef de projet Appian",
    company: "GutiLab Consulting, mission Ministère des Armées",
    description: "Pilotage d'une application de gestion des besoins d'infrastructure et d'installations réseau (environ 5 000 utilisateurs) et d'une application de déclaration et suivi d'incidents. Recette, accompagnement de l'équipe en méthodologie Agile, cadrage de nouveaux besoins.",
  },
  {
    period: "2022 - 2026",
    title: "Chef de projet IT / Développeur full-stack",
    company: "Groupe Casino",
    description: "Coordination de projets IT en environnement Agile et de prestataires. Application Appian de gestion des opérations promotionnelles, outils internes en Python / Django et Appian (pricing, tableaux de bord), déploiement magasins.",
  },
  {
    period: "2017 - 2022",
    title: "Alternant SI, chargé de projets / développement",
    company: "Groupe Casino",
    description: "Développement de l'ERP de la branche franchise (PHP, JS, plus de 50 utilisateurs), création de modules ERP et d'une application mobile pour les visites magasins des commerciaux.",
  },
];

const education = [
  {
    period: "2020 - 2022",
    title: "Manager de Projets Innovants",
    institution: "WebTech Institute Lyon",
    description: "Diplôme de manager de projets innovants.",
  },
  {
    period: "2019 - 2020",
    title: "Bachelor Concepteur Développeur d'Applications",
    institution: "ESAIP École d'Ingénieurs",
    description: "Formation en alternance (Casino).",
  },
  {
    period: "2017 - 2019",
    title: "Certifications Chargé de Projets Informatiques",
    institution: "SAINT-LOUIS Crest",
    description: "Assistant puis chargé de projets informatiques et réseaux, en alternance (Casino).",
  },
  {
    period: "2015 - 2017",
    title: "BTS Systèmes Numériques",
    institution: "SAINT-LOUIS Crest",
    description: "Option informatique et réseaux.",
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
            Chef de projet IT et Scrum Master avec une solide expertise en développement web
            et gestion de projets techniques.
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
                Je suis Simon Roux, Chef de projet informatique et Scrum Master avec une solide
                expertise en développement web et gestion de projets techniques.
              </p>
              <p>
                Expérimenté dans la mise en place de solutions sur mesure, j'accompagne les équipes
                avec flexibilité et efficacité, en utilisant les méthodologies agiles (Scrum, Kanban).
              </p>
              <p>
                Basé à Saint-Étienne / Lyon, je pilote aujourd'hui des applications Appian en tant que
                Product Owner, après près de neuf ans chez Groupe Casino entre développement et gestion de projet.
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
