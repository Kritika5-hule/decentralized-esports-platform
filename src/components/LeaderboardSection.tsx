import { motion } from "framer-motion";
import { Trophy, Medal } from "lucide-react";

const players = [
  { rank: 1, name: "0xNinja", wins: 342, earnings: "$128,400", avatar: "🥇" },
  { rank: 2, name: "CryptoSlayer", wins: 298, earnings: "$95,200", avatar: "🥈" },
  { rank: 3, name: "ChainBreaker", wins: 276, earnings: "$82,100", avatar: "🥉" },
  { rank: 4, name: "PixelWarden", wins: 251, earnings: "$71,500", avatar: "⚔️" },
  { rank: 5, name: "NeonPhantom", wins: 234, earnings: "$64,300", avatar: "👻" },
];

const LeaderboardSection = () => {
  return (
    <section id="leaderboard" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Leaderboard</span>
          </h2>
          <p className="text-muted-foreground">Top competitors this season</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto glass-card rounded-xl overflow-hidden neon-border"
        >
          <div className="grid grid-cols-4 gap-4 px-6 py-3 border-b border-border text-xs font-display text-muted-foreground uppercase tracking-wider">
            <span>Rank</span>
            <span>Player</span>
            <span className="text-right">Wins</span>
            <span className="text-right">Earnings</span>
          </div>

          {players.map((player, i) => (
            <motion.div
              key={player.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`grid grid-cols-4 gap-4 px-6 py-4 items-center border-b border-border/50 hover:bg-primary/5 transition-colors ${
                player.rank === 1 ? "bg-primary/5" : ""
              }`}
            >
              <span className="text-lg font-display font-bold">
                {player.rank <= 3 ? (
                  <span className="text-2xl">{player.avatar}</span>
                ) : (
                  <span className="text-muted-foreground">#{player.rank}</span>
                )}
              </span>
              <span className="font-semibold text-foreground font-display text-sm">
                {player.name}
              </span>
              <span className="text-right text-muted-foreground flex items-center justify-end gap-1">
                <Trophy className="h-3.5 w-3.5 text-primary" />
                {player.wins}
              </span>
              <span className="text-right font-semibold text-primary text-sm">
                {player.earnings}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LeaderboardSection;
