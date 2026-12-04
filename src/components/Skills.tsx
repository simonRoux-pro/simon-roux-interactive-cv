import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Product Ownership",
    skills: ["Cadrage du besoin", "User stories", "Gestion de backlog", "Recette", "Priorisation"],
  },
  {
    title: "Gestion de projet",
    skills: ["Coordination d'équipes", "Pilotage de prestataires", "Accompagnement Agile", "Formation"],
  },
  {
    title: "Méthodologies",
    skills: ["Scrum", "Kanban", "Agile"],
  },
  {
    title: "Low-code & Frameworks",
    skills: ["Appian", "Django", "React", "Svelte"],
  },
  {
    title: "Langages",
    skills: ["Python", "TypeScript", "JavaScript", "PHP", "SQL", "Kotlin"],
  },
  {
    title: "Données & Outils",
    skills: ["PostgreSQL", "MySQL", "Git", "Jira", "Confluence", "Vercel"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="competences" className="py-24">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Compétences Techniques</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Un ensemble complet de technologies modernes pour créer des applications
            performantes de bout en bout.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-shadow duration-300"
            >
              <h3 className="text-lg font-semibold mb-4 text-gradient">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 text-sm rounded-full bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
