import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Invoice App
      </h1>

      <div className="mt-6 flex flex-col gap-2">
        <Link href="/customers">Customers</Link>
        <Link href="/quotes">Quotes</Link>
        <Link href="/invoices">Invoices</Link>
      </div>
    </main>
  );
}