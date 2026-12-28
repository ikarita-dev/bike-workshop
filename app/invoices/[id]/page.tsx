// One invoice, with the button to pay it.
import { Price } from "@/components/price";
import { invoiceById } from "@/db/invoices";
import { paymentsAreOn } from "@/lib/payments";
import { payInvoice } from "./actions";

export default async function Invoice({ params }: { params: Promise<{ id: string }> }) {
  const invoice = await invoiceById(Number((await params).id));
  if (invoice.paid) return <p><Price cents={invoice.cents} /> Paid</p>;
  return <form action={payInvoice}><Price cents={invoice.cents} /><button name="id" value={invoice.id} disabled={!paymentsAreOn}>Pay</button>{!paymentsAreOn && <small>Payments are off: STRIPE_SECRET_KEY is not set.</small>}</form>;
}
