import { motion } from "framer-motion";
import { Clock, Users, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";

const tournaments = [
  {
    game: "Valorant",
    title: "Cyber Cup S3",
    prize: "5,000 USDT",
    players: "128/128",
    status: "Live",
    time: "Started 2h ago",
  },
  {
    game: "CS2",
    title: "Neon Clash Open",
    prize: "10,000 USDT",
    players: "64/64",
    status: "Live",
    time: "Started 45m ago",
  },
  {
    game: "League of Legends",
    title: "Chain Championship",
    prize: "25,000 USDT",
    players: "32/32",
    status: "Upcoming",
    time: "Starts in 3h",
  },
  {
    game: "Dota 2",
    title: "Decentralized Masters",
    prize: "15,000 USDT",
    players: "48/64",
    status: "Registering",
    time: "Starts in 12h",
  },
];

const statusColors: Record<string, string> = {
  Live: "bg-destructive/20 text-destructive",
  Upcoming: "bg-primary/20 text-primary",
  Registering: "bg-secondary/20 text-secondary",
};

const TournamentsSection = () => {
  return (
    <section id="tournaments" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Live <span className="neon-text-pink">Tournaments</span>
            </h2>
            <p className="text-muted-foreground">Compete now for real crypto prizes</p>
          </div>
          <Button variant="neon-outline" className="hidden md:flex">View All</Button>
        </motion.div>

        <div className="space-y-4">
          {tournaments.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:neon-border transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center font-display text-xs font-bold text-primary">
                  {t.game.slice(0, 3).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">{t.title}</h3>
                  <p className="text-xs text-muted-foreground">{t.game}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Coins className="h-4 w-4 text-primary" />
                  <span>{t.prize}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{t.players}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{t.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[t.status]}`}>
                  {t.status === "Live" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-destructive mr-1.5 animate-pulse-glow" />}
                  {t.status}
                </span>
                <Button variant="neon" size="sm">
                  {t.status === "Live" ? "Watch" : "Join"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TournamentsSection;
