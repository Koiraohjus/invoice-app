import { getCustomers } from "@/services/customer.service";
import { createQuoteAction } from "@/actions/quote.actions";

export default async function NewQuotePage() {
  const customers =
    await getCustomers();

  return (
    <main>
      <h1>New Quote</h1>
      {/*Server action to create new quote */}
      <form action={createQuoteAction}
            className="max-w-md">
        <div className="mb-4">
          <label className="block mb-1">
            Title
          </label>
          <input
            name="title"
            required
            className="border rounded w-full p-2"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Customer
          </label>
          <select
            name="customerId"
            required
            className="border rounded w-full p-2"
          >
            <option value="">
              Select customer
            </option>

            {customers.map(customer => (
              <option
                key={customer.id}
                value={customer.id}
              >
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <button 
          type="submit"
          className="border rounded px-4 py-2">
          Save
        </button>
      </form>
    </main>
  );
}