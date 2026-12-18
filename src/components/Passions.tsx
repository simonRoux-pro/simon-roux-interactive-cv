import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Gamepad2, Clapperboard } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Passion = {
  title: string;
  icon: LucideIcon;
  description: string;
  tags: string[];
  demo: string | null;
  github: string | null;
};

const passions: Passion[] = [
  {
    title: "League of Legends",
    icon: Gamepad2,
    description:
      "Joueur régulier, j'ai construit mon propre tableau de bord de statistiques : récupération des parties, stats par champion et par saison. Un bon terrain de jeu pour la data et la dataviz.",
    tags: ["Python", "Data", "Dataviz"],
    demo: "https://lol-stats-blush.vercel.app",
    github: "https://github.com/simonRoux-pro/lol-stats",
  },
  {
    title: "Star Wars",
    icon: Clapperboard,
    description:
      "Fan de la saga, je me suis fait un guide interactif de toutes les séries et de tous les films : une frise par ère, des fiches filtrables avec les notes des critiques, un suivi de ce que j'ai vu et un bouton « Que regarder ce soir ? ».",
    tags: ["Prototype", "IA générative", "UX"],
    demo: "https://simonroux-pro.github.io/star-wars-guide/",
    github: "https://github.com/simonRoux-pro/star-wars-guide",
  },
];

export const Passions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="passions" className="py-24">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            En dehors du travail
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mes Passions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ce qui m'occupe le soir et le week-end, souvent avec un peu de code au passage.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {passions.map((passion, index) => {
            const Icon = passion.icon;
            return (
              <motion.article
                key={passion.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    {passion.github && (
                      <a
                        href={passion.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                        aria-label="Voir sur GitHub"
                      >
                        <Github className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                      </a>
                    )}
                    {passion.demo && (
                      <a
                        href={passion.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                        aria-label="Ouvrir"
                      >
                        <ExternalLink className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {passion.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">{passion.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {passion.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
