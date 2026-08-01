import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import { useState } from "react";
import {
  TransactionBuilder,
  Operation,
  Asset,
  Networks,
  Horizon // <-- We import Horizon from the new SDK
} from "@stellar/stellar-sdk";

import { signTransaction } from "@stellar/freighter-api";

// 1. Initialize the server here to guarantee it perfectly matches the TransactionBuilder
const server = new Horizon.Server("https://horizon-testnet.stellar.org");

function SendPayment({
  walletAddress,
  onPaymentSuccess,
}) {
      const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function copyHash() {
  const hash = status.split("Transaction Hash:\n")[1];

  if (hash) {
    navigator.clipboard.writeText(hash);
    toast.success("Transaction Hash Copied!");
  }
}

function openExplorer() {
  const hash = status.split("Transaction Hash:\n")[1];

  if (hash) {
    window.open(
      `https://stellar.expert/explorer/testnet/tx/${hash}`,
      "_blank"
    );
  }
}

  async function sendXLM() {
    try {
      if (!walletAddress) {
        setStatus("❌ Please connect your wallet first.");
        return;
      }

      if (!walletAddress) {
  setStatus("❌ Please connect your wallet first.");
  return;
}

if (!destination || !amount) {
  setStatus("❌ Please enter destination and amount.");
  return;
}

// Validate Stellar Address
if (!destination.startsWith("G") || destination.length !== 56) {
  toast.error("Invalid Stellar Address");
  setStatus("❌ Invalid Stellar Address");
  return;
}

// ✅ Validate Amount
const paymentAmount = Number(amount);

if (isNaN(paymentAmount) || paymentAmount <= 0) {
  toast.error("Enter a valid amount");
  setStatus("❌ Amount must be greater than 0");
  return;
}

setLoading(true);
setStatus("⏳ Building transaction...");

      // 2. Load account using the unified server
      const account = await server.loadAccount(walletAddress);
      const fee = await server.fetchBaseFee();

      let destinationExists = true;
      try {
        await server.loadAccount(destination);
      } catch (error) {
        if (error.response && error.response.status === 404) {
          destinationExists = false;
        } else {
          throw error;
        }
      }

      const operation = destinationExists
        ? Operation.payment({
            destination,
            asset: Asset.native(),
            amount: amount.toString(),
          })
        : Operation.createAccount({
            destination,
            startingBalance: amount.toString(),
          });

      const transaction = new TransactionBuilder(account, {
        fee,
        networkPassphrase: Networks.TESTNET,
      })
        .addOperation(operation)
        .setTimeout(180)
        .build();

      setStatus("✍️ Waiting for Freighter approval...");

      // 3. THIS IS THE ONLY TIME we declare signedXdr!
      const signedXdr = await signTransaction(transaction.toXDR(), {
        network: "TESTNET",
        networkPassphrase: Networks.TESTNET, // Required so Freighter knows it's a Testnet transaction
        accountToSign: walletAddress,
      });

      // 4. Catch if the user hits "Decline" in Freighter
      if (typeof signedXdr === "object" && signedXdr.error) {
    setLoading(false);
    toast.error("Freighter rejected the transaction.");
    setStatus("❌ Freighter Error: " + signedXdr.error);
    return;
}

      const finalXdrString = typeof signedXdr === "string" ? signedXdr : signedXdr.signedTxXdr;

      if (!finalXdrString) {
    setLoading(false);
    toast.error("Could not get signed transaction.");
    setStatus("❌ Could not get signed transaction from Freighter.");
    return;
}

      setStatus("📤 Submitting transaction to network...");

      // 5. Parse it back into an object
      const signedTransaction = TransactionBuilder.fromXDR(
        finalXdrString,
        Networks.TESTNET
      );

      // 6. Submit cleanly using the unified SDK!
      const response = await server.submitTransaction(signedTransaction);

      console.log("Transaction Result:", response);

toast.success("Payment Sent Successfully!");

setDestination("");
setAmount("");


if (onPaymentSuccess) {
  onPaymentSuccess();
}
setStatus(`✅ Payment Successful!\nTransaction Hash:\n${response.hash}`);
setLoading(false);      
    }  catch (err) {
  setLoading(false);
  toast.error("Transaction Failed!");

  console.error(err);

  if (err.response && err.response.data && err.response.data.extras) {
    const codes = err.response.data.extras.result_codes;

    setStatus(
      `❌ Network Rejection:\nTransaction Code: ${codes.transaction}\nOperation Code: ${codes.operations?.join(", ")}`
    );
  } else {
    setStatus("❌ " + (err.message || "An unknown error occurred."));
  }
}
  }

  return (
  <div className="mt-8 bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">

    <h2 className="text-2xl font-bold text-white mb-6">
      📤 Send XLM
    </h2>

    <div className="space-y-5">

      <div>
        <label className="block text-gray-300 mb-2">
          Recipient Address
        </label>

        <input
          type="text"
          placeholder="Enter Stellar Wallet Address"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full rounded-xl bg-slate-900 border border-slate-700 text-white p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-gray-300 mb-2">
          Amount (XLM)
        </label>

        <input
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full rounded-xl bg-slate-900 border border-slate-700 text-white p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      

      <button
  onClick={sendXLM}
  disabled={loading || !walletAddress}
  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:bg-gray-500 text-white font-bold py-4 rounded-xl transition duration-300 shadow-lg flex justify-center items-center gap-3"
>
  {loading ? (
    <>
      <ClipLoader size={20} color="#ffffff" />
      Sending...
    </>
  ) : (
    <>
  {walletAddress ? "🚀 Send XLM" : "🔒 Connect Wallet First"}
</>
  )}
</button>
{status && (
  <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mt-4">

    <p
      className={`whitespace-pre-wrap font-semibold ${
        status.startsWith("✅")
          ? "text-green-400"
          : status.startsWith("⏳")
          ? "text-yellow-400"
          : "text-red-400"
      }`}
    >
      {status}
    </p>

    {status.startsWith("✅") && (
  <div className="flex flex-wrap gap-3 mt-4">

    <button
      onClick={copyHash}
      className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition"
    >
      📋 Copy Hash
    </button>

    <button
      onClick={openExplorer}
      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition"
    >
      🌍 View on Explorer
    </button>

  </div>
)}

  </div>
)}

    </div>

  </div>
);
}

export default SendPayment;