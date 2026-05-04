import WalletButton from "./WalletButton";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-zinc-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-black font-bold text-sm">S</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            Soroban<span className="text-green-500">Pay</span>
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-zinc-400 hover:text-green-500 text-sm transition-colors"
          >
            Dashboard
          </a>
          <a
            href="#invoices"
            className="text-zinc-400 hover:text-green-500 text-sm transition-colors"
          >
            Invoices
          </a>
          <a
            href="#transactions"
            className="text-zinc-400 hover:text-green-500 text-sm transition-colors"
          >
            Transactions
          </a>
          <a
            href="https://developers.stellar.org/docs/smart-contracts"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-green-500 text-sm transition-colors"
          >
            Docs
          </a>
        </div>

        {/* Wallet Connect */}
        <WalletButton />
      </div>
    </nav>
  );
}
