import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Wallet from "./components/Wallet";
import Balance from "./components/Balance";
import SendPayment from "./components/SendPayment";

function App() {
const [walletAddress, setWalletAddress] = useState("");
const [refreshBalance, setRefreshBalance] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center p-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-8"
      >
        <Navbar />

        <div className="mt-8">
          <Wallet
            walletAddress={walletAddress}
            setWalletAddress={setWalletAddress}
          />
        </div>

        <div className="mt-8">
<Balance
  walletAddress={walletAddress}
  refreshBalance={refreshBalance}
/>        </div>

        <div className="mt-8">
<SendPayment
  walletAddress={walletAddress}
  onPaymentSuccess={() =>
    setRefreshBalance(prev => !prev)
  }
/>        </div>

      </motion.div>

    </div>
  );
}

export default App;