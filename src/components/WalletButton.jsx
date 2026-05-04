import { useState } from "react";

export default function WalletButton() {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState("");

  const handleConnect = () => {
    if (connected) {
      setConnected(false);
      setAddress("");
    } else {
      // Simulate wallet connection — replace with real Freighter/Albedo integration
      const mockAddress = "GBXXX...A7YZ";
      setAddress(mockAddress);
      setConnected(true);
    }
  };

  return (
    <button
      onClick={handleConnect}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
        connected
          ? "bg-zinc-900 border-green-500 text-green-400 hover:bg-zinc-800"
          : "bg-green-500 border-green-500 text-black hover:bg-green-400"
      }`}
    >
      {connected ? (
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
          {address}
        </span>
      ) : (
        "Connect Wallet"
      )}
    </button>
  );
}
