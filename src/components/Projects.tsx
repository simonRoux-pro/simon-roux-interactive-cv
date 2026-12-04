import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Vroom",
    description: "Vaine Réécriture des Outils d'Offre à la Mobilité - Application de gestion de mobilité.",
    technologies: ["TypeScript"],
    github: "https://github.com/simonRoux-pro/vroom",
    demo: null,
  },
  {
    title: "Sainté Populaire",
    description: "Site du mouvement citoyen stéphanois Sainté Populaire : actualités, agenda, espace militant.",
    technologies: ["Svelte", "PHP"],
    github: "https://github.com/simonRoux-pro/sainte_populaire",
    demo: "https://saintepop.vercel.app",
  },
  {
    title: "DeepSeek Assistant",
    description: "Création d'un assistant conversationnel basé sur DeepSeek.",
    technologies: ["Python", "AI"],
    github: "https://github.com/simonRoux-pro/deepseek_assistant",
    demo: null,
  },
  {
    title: "CQRS-ES",
    description: "Implémentation des patterns CQRS et Event Sourcing.",
    technologies: ["TypeScript"],
    github: "https://github.com/RouxSimon/cqrs-es",
    demo: null,
  },
  {
    title: "RecoChess",
    description: "Projet de reconnaissance d'échiquiers par vision par ordinateur.",
    technologies: ["Python", "Computer Vision"],
    github: "https://github.com/RouxSimon/RecoChess",
    demo: null,
  },
  {
    title: "BuildIt",
    description: "Application pour construire d'autres applications.",
    technologies: ["PHP"],
    github: "https://github.com/RouxSimon/BuildIt",
    demo: null,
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
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projets" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mes Projets</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une sélection de projets qui illustrent ma capacité à créer des solutions
            techniques complètes et innovantes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.article
              key={index}
              variants={itemVariants}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Folder className="h-6 w-6 text-primary" />
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    aria-label="Voir sur GitHub"
                  >
                    <Github className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-secondary transition-colors"
                      aria-label="Voir la démo"
                    >
                      <ExternalLink className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="outline" size="lg">
              <a
                href="https://github.com/simonRoux-pro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="h-5 w-5" />
                GitHub Pro
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://github.com/RouxSimon"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="h-5 w-5" />
                GitHub Perso
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
