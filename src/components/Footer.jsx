export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 px-6 py-12 mt-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-black font-bold text-xs">S</span>
              </div>
              <span className="text-white font-bold text-base">
                Soroban<span className="text-green-500">Pay</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Decentralized invoice and payment infrastructure built on Soroban
              smart contracts and the Stellar network.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2.5">
              {["Dashboard", "Invoices", "Transactions", "QR Payments"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-zinc-400 hover:text-green-400 text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {[
                {
                  label: "Soroban Docs",
                  href: "https://developers.stellar.org/docs/smart-contracts",
                },
                {
                  label: "Stellar Network",
                  href: "https://stellar.org",
                },
                {
                  label: "Stellar Expert",
                  href: "https://stellar.expert",
                },
                {
                  label: "GitHub",
                  href: "https://github.com",
                },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-green-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-500 text-xs">
            © 2026 SorobanPay. MIT License.
          </p>
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Stellar Mainnet
          </div>
        </div>
      </div>
    </footer>
  );
}
