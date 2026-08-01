import { useEffect, useState } from "react";
import { server } from "../utils/stellar";

function Balance({ walletAddress, refreshBalance }) {
const [balance, setBalance] = useState("Loading...");
  useEffect(() => {
    async function getBalance() {
      if (!walletAddress) {
      setBalance("--");        return;
      }

      try {
        const account = await server.loadAccount(walletAddress);

        const nativeBalance = account.balances.find(
          (asset) => asset.asset_type === "native"
        );

        if (nativeBalance) {
          setBalance(nativeBalance.balance);
        }
      } catch (err) {
        console.error(err);
        setBalance("Error");
      }
    }

    getBalance();
}, [walletAddress, refreshBalance]);
  return (
    <div className="mt-8 bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-gray-400 text-sm">
            Available Balance
          </p>

<h1 className="text-5xl font-extrabold text-yellow-400 mt-2">            {balance}
          </h1>

          <p className="text-gray-300 mt-1">
            XLM
          </p>
        </div>

        <div className="text-6xl">
          💰
        </div>

      </div>

    </div>
  );
}

export default Balance;