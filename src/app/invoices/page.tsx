import Link from "next/link";
import { getInvoices } from "@/services/invoice.service";

//Read all invoces from database directly through service
export default async function InvoicesPage() {
  const invoices = await getInvoices();

  return (
    <main>
      <h1 className="text-3xl font-bold mb-4">
        Invoices
      </h1>

      <Link
        href="/invoices/new"
        className="inline-block mb-4"
      >
        New Invoice
      </Link>
      {invoices.map((invoice) => (
        <div
          key={invoice.id}
          className="border rounded p-4 mb-4"
        >
          <Link
            href={`/invoices/${invoice.id}`}
          >
            <h2 className="font-semibold">
              {invoice.invoiceNumber}
            </h2>
          </Link>

          <p>
            Customer: {invoice.customer.name}
          </p>

          <p>
            Reference:
            {invoice.referenceNumber}
          </p>

          <p>
            Due:
            {invoice.dueDate.toLocaleDateString()}
          </p>
        </div>
      ))}
    </main>
  );
}