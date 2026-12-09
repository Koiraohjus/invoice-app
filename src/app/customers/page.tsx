//Customers page
import Link from "next/link";
import { getCustomers } from "@/services/customer.service";

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Customers
      </h1>
      {/*Add new customer*/}
      <Link 
      href="/customers/new"
      className="inline-block mb-4">
        New Customer
      </Link>
      {customers.map((customer) => (
        <div
          key={customer.id}
          className="border rounded p-4 mb-4"
        >
          <Link href={`/customers/${customer.id}`}>
            {customer.name}
          </Link>
          <p>{customer.company}</p>
          <p>{customer.email}</p>
        </div>
      ))}
    </main>
  );
}