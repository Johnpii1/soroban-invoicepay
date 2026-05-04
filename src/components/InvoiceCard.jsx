const STATUS_STYLES = {
  Paid: "bg-green-500/10 text-green-400 border-green-500/30",
  Pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  Overdue: "bg-red-500/10 text-red-400 border-red-500/30",
};

export default function InvoiceCard({ invoice }) {
  const { id, client, amount, status, dueDate, description } = invoice;

  const handleDownload = () => {
    const content = `
SOROBAN INVOICEPAY — RECEIPT
=============================
Invoice ID : ${id}
Client     : ${client}
Amount     : ${amount}
Status     : ${status}
Due Date   : ${dueDate || "N/A"}
Description: ${description || "N/A"}
=============================
Generated  : ${new Date().toLocaleString()}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${id}-receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-zinc-500 font-mono mb-0.5">{id}</p>
          <p className="text-white font-semibold">{client}</p>
        </div>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
            STATUS_STYLES[status] || STATUS_STYLES.Pending
          }`}
        >
          {status}
        </span>
      </div>

      <p className="text-2xl font-bold text-green-400 mb-1">{amount}</p>
      {dueDate && (
        <p className="text-xs text-zinc-500 mb-3">Due: {dueDate}</p>
      )}
      {description && (
        <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{description}</p>
      )}

      <button
        onClick={handleDownload}
        className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-green-400 transition-colors"
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        Download Receipt
      </button>
    </div>
  );
}
