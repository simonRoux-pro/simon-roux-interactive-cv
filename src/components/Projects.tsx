import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Application E-commerce",
    description: "Plateforme e-commerce complète avec panier, paiement et gestion des commandes. Architecture microservices avec API REST.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Docker"],
    github: "https://github.com/simonRoux-pro",
    demo: null,
  },
  {
    title: "Dashboard Analytics",
    description: "Tableau de bord interactif pour visualiser des données en temps réel avec graphiques dynamiques et exports.",
    technologies: ["Vue.js", "Python", "FastAPI", "MongoDB", "Chart.js"],
    github: "https://github.com/simonRoux-pro",
    demo: null,
  },
  {
    title: "API Cloud Native",
    description: "API REST haute performance déployée sur GCP avec auto-scaling et monitoring intégré.",
    technologies: ["Go", "GCP", "Kubernetes", "Redis", "Prometheus"],
    github: "https://github.com/simonRoux-pro",
    demo: null,
  },
  {
    title: "Application Mobile",
    description: "Application mobile cross-platform pour la gestion de tâches avec synchronisation cloud.",
    technologies: ["React Native", "TypeScript", "Firebase", "Redux"],
    github: "https://github.com/simonRoux-pro",
    demo: null,
  },
  {
    title: "Système de Chat",
    description: "Application de messagerie temps réel avec WebSockets, rooms et notifications push.",
    technologies: ["Node.js", "Socket.io", "React", "MongoDB", "Redis"],
    github: "https://github.com/simonRoux-pro",
    demo: null,
  },
  {
    title: "Outil DevOps",
    description: "CLI et dashboard pour automatiser les déploiements et monitorer les infrastructures cloud.",
    technologies: ["Python", "Docker", "Terraform", "AWS", "Grafana"],
    github: "https://github.com/simonRoux-pro",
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
          <Button asChild variant="outline" size="lg">
            <a
              href="https://github.com/simonRoux-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Github className="h-5 w-5" />
              Voir tous mes projets sur GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
