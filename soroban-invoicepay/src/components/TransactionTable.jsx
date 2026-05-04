import { useState } from "react";
import { transactions } from "../data/invoices";
import PaymentStatus from "./PaymentStatus";

export default function TransactionTable() {
  const [filter, setFilter] = useState("All");

  const statuses = ["All", "Paid", "Pending", "Overdue"];

  const filtered =
    filter === "All"
      ? transactions
      : transactions.filter((tx) => tx.status === filter);

  const truncate = (str, len = 12) =>
    str.length > len ? `${str.slice(0, len)}...` : str;

  return (
    <section id="transactions" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-1">Transactions</h2>
            <p className="text-zinc-400 text-sm">
              On-chain payment history and invoice status
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filter === s
                    ? "bg-green-500 text-black"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left text-zinc-500 font-medium px-6 py-4">
                  TX Hash
                </th>
                <th className="text-left text-zinc-500 font-medium px-6 py-4">
                  Sender
                </th>
                <th className="text-left text-zinc-500 font-medium px-6 py-4">
                  Amount
                </th>
                <th className="text-left text-zinc-500 font-medium px-6 py-4">
                  Status
                </th>
                <th className="text-left text-zinc-500 font-medium px-6 py-4">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, i) => (
                <tr
                  key={tx.hash}
                  className={`border-b border-zinc-800 last:border-0 hover:bg-zinc-800/50 transition-colors ${
                    i % 2 === 0 ? "" : "bg-zinc-900/50"
                  }`}
                >
                  <td className="px-6 py-4 font-mono text-zinc-300 text-xs">
                    <a
                      href={`https://stellar.expert/explorer/public/tx/${tx.hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-green-400 transition-colors"
                      title={tx.hash}
                    >
                      {truncate(tx.hash, 16)}
                    </a>
                  </td>
                  <td className="px-6 py-4 font-mono text-zinc-300 text-xs">
                    {truncate(tx.sender, 14)}
                  </td>
                  <td className="px-6 py-4 text-green-400 font-semibold">
                    {tx.amount}
                  </td>
                  <td className="px-6 py-4">
                    <PaymentStatus status={tx.status} />
                  </td>
                  <td className="px-6 py-4 text-zinc-400 text-xs">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-zinc-500 text-sm">
              No transactions found.
            </div>
          )}
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {filtered.map((tx) => (
            <div
              key={tx.hash}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-400">
                  {truncate(tx.hash, 14)}
                </span>
                <PaymentStatus status={tx.status} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-green-400 font-bold">{tx.amount}</span>
                <span className="text-zinc-500 text-xs">{tx.date}</span>
              </div>
              <div className="text-xs text-zinc-500 font-mono">
                From: {truncate(tx.sender, 18)}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-8 text-zinc-500 text-sm">
              No transactions found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
