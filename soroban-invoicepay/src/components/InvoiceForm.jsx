import { useState } from "react";

const TOKEN_TYPES = ["XLM", "USDC", "yXLM", "AQUA"];

export default function InvoiceForm() {
  const [form, setForm] = useState({
    clientName: "",
    amount: "",
    tokenType: "XLM",
    dueDate: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [invoiceId, setInvoiceId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = `INV-${Date.now().toString(36).toUpperCase()}`;
    setInvoiceId(id);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      clientName: "",
      amount: "",
      tokenType: "XLM",
      dueDate: "",
      description: "",
    });
    setSubmitted(false);
    setInvoiceId(null);
  };

  return (
    <section id="invoices" className="px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">Create Invoice</h2>
        <p className="text-zinc-400 mb-8 text-sm">
          Fill in the details below to generate a blockchain-ready invoice.
        </p>

        {submitted ? (
          <div className="bg-zinc-900 border border-green-500 rounded-xl p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-7 h-7 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-green-400 mb-1">
              Invoice Created!
            </h3>
            <p className="text-zinc-400 text-sm mb-4">
              Invoice ID:{" "}
              <span className="text-white font-mono font-semibold">
                {invoiceId}
              </span>
            </p>
            <div className="bg-zinc-800 rounded-lg p-4 text-left text-sm space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-400">Client</span>
                <span className="text-white">{form.clientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Amount</span>
                <span className="text-green-400 font-semibold">
                  {form.amount} {form.tokenType}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Due Date</span>
                <span className="text-white">{form.dueDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Status</span>
                <span className="text-yellow-400">Pending</span>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Create Another Invoice
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 space-y-5"
          >
            {/* Client Name */}
            <div>
              <label className="block text-sm text-zinc-400 mb-1.5">
                Client Name
              </label>
              <input
                type="text"
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                required
                placeholder="e.g. John Doe"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-green-500 transition-colors text-sm"
              />
            </div>

            {/* Amount + Token */}
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-sm text-zinc-400 mb-1.5">
                  Amount
                </label>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  required
                  min="0"
                  step="any"
                  placeholder="0.00"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-green-500 transition-colors text-sm"
                />
              </div>
              <div className="w-32">
                <label className="block text-sm text-zinc-400 mb-1.5">
                  Token
                </label>
                <select
                  name="tokenType"
                  value={form.tokenType}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors text-sm"
                >
                  {TOKEN_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm text-zinc-400 mb-1.5">
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-500 transition-colors text-sm [color-scheme:dark]"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-zinc-400 mb-1.5">
                Invoice Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe the work or service..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-green-500 transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-400 text-black font-semibold py-3 rounded-lg transition-colors text-sm"
            >
              Create Invoice
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
