import { FaRocket } from "react-icons/fa";

function Navbar() {
  return (
    <div className="flex items-center justify-between border-b border-white/20 pb-6">
      <div>
        <h1 className="text-4xl font-bold text-white flex items-center gap-3">
          <FaRocket className="text-cyan-400" />
          Stellar Payment
        </h1>

        <p className="text-gray-300 mt-2">
          Secure • Fast • Stellar Testnet
        </p>
      </div>

      <div className="bg-cyan-500/20 border border-cyan-400 px-4 py-2 rounded-full">
        <span className="text-cyan-300 font-semibold">
          TESTNET
        </span>
      </div>
    </div>
  );
}

export default Navbar;