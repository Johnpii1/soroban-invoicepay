# Soroban InvoicePay

A decentralized Web3 invoice and payment platform built on Soroban.

## Overview

Soroban InvoicePay enables freelancers and businesses to create blockchain-powered invoices, receive payments in Stellar assets, and track transactions transparently.

## Features

- Create invoices with client name, amount, token type, due date, and description
- Wallet integration (connect/disconnect UI — ready for Freighter/Albedo)
- QR code payments via Stellar SEP-0007 payment URIs
- Payment tracking with status filters (Paid / Pending / Overdue)
- Downloadable text receipts per invoice
- Responsive dashboard — mobile + desktop
- Stellar asset support: XLM, USDC, yXLM, AQUA

## Tech Stack

- React 18
- TailwindCSS v4
- Vite 6
- react-qr-code
- Soroban / Stellar (integration-ready)

## Installation

```bash
git clone https://github.com/yourusername/soroban-invoicepay.git
cd soroban-invoicepay
npm install
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── InvoiceForm.jsx
│   ├── InvoiceCard.jsx
│   ├── PaymentStatus.jsx
│   ├── QRPayment.jsx
│   ├── WalletButton.jsx
│   ├── TransactionTable.jsx
│   └── Footer.jsx
├── pages/
│   └── Home.jsx
├── data/
│   └── invoices.js
├── App.jsx
└── main.jsx
```

## Future Improvements

- Smart contract integration (Soroban escrow)
- Multi-wallet support (Freighter, Albedo, xBull)
- PDF invoice generation
- Analytics dashboard with charts
- Recurring invoices
- Dark/light mode toggle
- Email notifications

## License

MIT
