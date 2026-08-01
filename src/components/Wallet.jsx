import { useState } from "react";
import {
  isConnected,
  requestAccess,
} from "@stellar/freighter-api";

function Wallet({ walletAddress, setWalletAddress }) {
  const [connected, setConnected] = useState(false);

  async function connectWallet() {
    try {
      const connectedResult = await isConnected();

      if (!connectedResult.isConnected) {
        const access = await requestAccess();

        if (access.error) {
          alert(access.error);
          return;
        }

        setWalletAddress(access.address);
        setConnected(true);
      } else {
        const access = await requestAccess();

        if (access.error) {
          alert(access.error);
          return;
        }

        setWalletAddress(access.address);
        setConnected(true);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect Freighter.");
    }
  }

  function disconnectWallet() {
    setWalletAddress("");
    setConnected(false);
  }

  function copyAddress() {
    navigator.clipboard.writeText(walletAddress);
    alert("Wallet Address Copied!");
  }

  return (
    <div className="mt-8">

      {!connected ? (
        <button
          onClick={connectWallet}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg"
        >
          🔗 Connect Wallet
        </button>
      ) : (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-xl font-bold text-white">
              💼 Connected Wallet
            </h2>

            <button
              onClick={disconnectWallet}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Disconnect
            </button>

          </div>

          <div className="bg-slate-900 rounded-xl p-4">

            <p className="text-gray-400 text-sm mb-2">
              Wallet Address
            </p>

            <p className="text-green-400 font-mono text-lg">
  {walletAddress.slice(0, 8)}...
  {walletAddress.slice(-8)}
</p>

          </div>

          <button
            onClick={copyAddress}
            className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg transition"
          >
            📋 Copy Address
          </button>

        </div>
      )}

    </div>
  );
}

export default Wallet;