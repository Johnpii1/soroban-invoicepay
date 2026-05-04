import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import InvoiceForm from "../components/InvoiceForm";
import QRPayment from "../components/QRPayment";
import TransactionTable from "../components/TransactionTable";
import Footer from "../components/Footer";

export default function Home() {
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
