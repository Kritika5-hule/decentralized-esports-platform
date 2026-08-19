import { motion } from "framer-motion";
import { Shield, Trophy, Coins, Zap, Users, Globe } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trustless Matches",
    description: "Smart contracts ensure fair play. No middlemen, no disputes — just pure competition.",
  },
  {
    icon: Trophy,
    title: "On-Chain Tournaments",
    description: "Transparent brackets and results recorded permanently on the blockchain.",
  },
  {
    icon: Coins,
    title: "Crypto Rewards",
    description: "Win tokens and NFT prizes. Instant payouts directly to your wallet.",
  },
  {
    icon: Zap,
    title: "Low Latency",
    description: "Optimized infrastructure for lag-free competitive gaming experiences.",
  },
  {
    icon: Users,
    title: "DAO Governance",
    description: "Community-driven platform decisions. Vote on rules, games, and prize pools.",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "No borders, no restrictions. Anyone with a wallet can compete worldwide.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why <span className="neon-text">NexArena</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built for gamers, governed by players. A truly decentralized competitive platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-lg p-6 hover:neon-border transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
