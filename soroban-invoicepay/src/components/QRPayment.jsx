import { useState } from "react";
import QRCode from "react-qr-code";

const DEMO_ADDRESS = "GBXXX7YNZXYZ1234SOROBANPAYSTELLARADDRESSEXAMPLE7A";

export default function QRPayment() {
  const [address, setAddress] = useState(DEMO_ADDRESS);
  const [amount, setAmount] = useState("100");
  const [token, setToken] = useState("XLM");
  const [copied, setCopied] = useState(false);

  const paymentUri = `stellar:${address}?amount=${amount}&asset_code=${token}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="px-6 py-16 bg-zinc-950">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">QR Payment</h2>
        <p className="text-zinc-400 mb-8 text-sm">
          Generate a QR code for instant wallet-to-wallet payment on Stellar.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* QR Code */}
            <div className="flex flex-col items-center gap-4">
              <div className="bg-white p-4 rounded-xl">
                <QRCode value={paymentUri} size={180} />
              </div>
              <p className="text-xs text-zinc-500 text-center">
                Scan with any Stellar-compatible wallet
              </p>
            </div>

            {/* Controls */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">
                  Wallet Address
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-green-500 transition-colors"
                  />
                  <button
                    onClick={handleCopy}
                    className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-xs text-zinc-400 hover:text-green-400 hover:border-green-500 transition-colors whitespace-nowrap"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm text-zinc-400 mb-1.5">
                    Amount
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0"
                    step="any"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-green-500 transition-colors"
                  />
                </div>
                <div className="w-24">
                  <label className="block text-sm text-zinc-400 mb-1.5">
                    Token
                  </label>
                  <select
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-green-500 transition-colors"
                  >
                    {["XLM", "USDC", "yXLM", "AQUA"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-zinc-800 rounded-lg p-3 text-xs font-mono text-zinc-400 break-all">
                {paymentUri}
              </div>

              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Stellar SEP-0007 payment URI
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
