import { Gamepad2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="h-6 w-6 text-primary" />
              <span className="font-display text-lg font-bold neon-text">NEXARENA</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The future of competitive gaming is decentralized.
            </p>
          </div>

          {[
            { title: "Platform", links: ["Tournaments", "Leaderboard", "Marketplace", "Governance"] },
            { title: "Resources", links: ["Docs", "API", "Whitepaper", "Blog"] },
            { title: "Community", links: ["Discord", "Twitter", "Telegram", "GitHub"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold text-foreground mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-10 pt-6 text-center text-xs text-muted-foreground">
          © 2026 NexArena. All rights reserved. Built on blockchain.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
