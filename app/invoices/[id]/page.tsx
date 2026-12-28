// One invoice.
import { Price } from "@/components/price";
import { invoiceById } from "@/db/invoices";

export default async function Invoice({ params }: { params: Promise<{ id: string }> }) {
  const invoice = await invoiceById(Number((await params).id));
  return <p><Price cents={invoice.cents} />{invoice.paid && " Paid"}</p>;
}
