import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InvoiceForm from "./components/InvoiceForm";
import TransactionTable from "./components/TransactionTable";
import QRPayment from "./components/QRPayment";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <InvoiceForm />
      <QRPayment />
      <TransactionTable />
      <Footer />
    </div>
  );
}
