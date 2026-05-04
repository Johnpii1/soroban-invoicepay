export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-24 text-center">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-green-500 opacity-5 blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-zinc-400 text-xs font-medium">
            Built on Soroban · Stellar Network
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Web3 Invoice &amp; Payment
          <br />
          <span className="text-green-500">Infrastructure</span> Built on Soroban
        </h1>

        {/* Subtext */}
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Create blockchain-powered invoices, receive payments in Stellar assets,
          and track every transaction with full on-chain transparency. Built for
          freelancers, agencies, and Web3 businesses.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            "Freelancer Payments",
            "Secure Invoices",
            "Blockchain Transparency",
            "QR Code Payments",
            "XLM & Stellar Assets",
          ].map((tag) => (
            <span
              key={tag}
              className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-4 py-1.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#invoices"
            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Create Invoice
          </a>
          <a
            href="#transactions"
            className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            View Transactions
          </a>
        </div>
      </div>
    </section>
  );
}
