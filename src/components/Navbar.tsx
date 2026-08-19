import { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { connectWallet } from "@/lib/wallet";

const navItems = [
  { label: "Tournaments", to: "/tournaments" },
  { label: "Leaderboard", to: "/leaderboard" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "History", to: "/history" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showGames, setShowGames] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleWalletConnect = async () => {
    try {
      const address = await connectWallet();
      if (address) {
        setWalletAddress(address);
      }
    } catch (error) {
      console.error(error);
      alert("Wallet connection failed");
    }
  };

  const shortAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border"
      >
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <NavLink to="/" className="flex items-center gap-2">
            <Gamepad2 className="h-7 w-7 text-primary" />
            <span className="font-display text-xl font-bold neon-text">
              NEXARENA
            </span>
          </NavLink>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300 tracking-wide"
                activeClassName="text-primary"
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="neon-outline"
              size="sm"
              onClick={handleWalletConnect}
            >
              {walletAddress ? shortAddress(walletAddress) : "Connect Wallet"}
            </Button>

            <Button
              variant="neon"
              size="sm"
              onClick={() => setShowGames((prev) => !prev)}
            >
              Play Now
            </Button>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden glass-card border-t border-border px-6 py-4 space-y-4"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="block font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                activeClassName="text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="flex flex-col gap-2 pt-2">
              <Button
                variant="neon-outline"
                size="sm"
                onClick={() => {
                  handleWalletConnect();
                  setMobileOpen(false);
                }}
              >
                {walletAddress ? shortAddress(walletAddress) : "Connect Wallet"}
              </Button>

              <Button
                variant="neon"
                size="sm"
                onClick={() => {
                  setShowGames((prev) => !prev);
                  setMobileOpen(false);
                }}
              >
                Play Now
              </Button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {showGames && (
        <div className="fixed top-20 left-0 right-0 z-40 bg-background border-b border-border shadow-lg py-8">
          <div className="container mx-auto text-center">
            <h2 className="text-2xl font-bold mb-6 neon-text">
              🎮 Select Your Game
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div
                onClick={() => {
                  setShowGames(false);
                  navigate("/tic-tac-toe");
                }}
                className="glass-card p-6 rounded-xl hover:scale-105 transition cursor-pointer"
              >
                Tic Tac Toe
              </div>

              <div
                onClick={() => {
                  setShowGames(false);
                  navigate("/snakes-and-ladders");
                }}
                className="glass-card p-6 rounded-xl hover:scale-105 transition cursor-pointer"
              >
                Snakes & Ladders
              </div>

              <div className="glass-card p-6 rounded-xl opacity-70 cursor-not-allowed">
                Ludo
              </div>

              <div className="glass-card p-6 rounded-xl opacity-70 cursor-not-allowed">
                Chess
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;