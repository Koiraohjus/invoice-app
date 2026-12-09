import { getQuoteById } from "@/services/quote.service";
import Link from "next/link"

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function QuotePage(
  { params }: Props
) {
  const { id } = await params;

  const quote = await getQuoteById(
    Number(id)
  );

  if (!quote) {
    return <h1>Quote not found</h1>;
  }

  return (
    <main>
      <h1>{quote.title}</h1>

      <p>
        Customer:
        {quote.customer.name}
      </p>
      <Link href={`/quotes/${quote.id}/items/new`}>
        Add Item
      </Link>
      <h2>Items</h2>

      {quote.items.map((item) => (
        <div key={item.id}>
          <p>{item.description}</p>
          <p>{item.quantity}</p>
          <p>{item.unitPrice}</p>
        </div>
      ))}
    </main>
  );
}