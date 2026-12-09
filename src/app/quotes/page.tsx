//Quotes page
import { getQuotes } from "@/services/quote.service";
import Link from "next/link"

export default async function QuotesPage() {
  const quotes = await getQuotes();

  return (
    <main>
      <h1 className="text-3xl font-bold mb-4">
        Quotes
      </h1>

      <Link
        href="/quotes/new"
        className="inline-block mb-4"
      >
        New Quote
      </Link>

      {quotes.map((quote) => (
        <div
          key={quote.id}
          className="border rounded p-4 mb-4"
        >
          <Link href={`/quotes/${quote.id}`}>
            <h2 className="font-semibold">
              {quote.title}
            </h2>
          </Link>

          <p>
            Customer: {quote.customer.name}
          </p>
        </div>
      ))}
    </main>
  );
}