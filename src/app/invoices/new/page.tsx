import { createInvoiceAction } from "@/actions/invoice.actions";
import { getCustomers } from "@/services/customer.service";

export default async function NewInvoicePage() {
  const customers = await getCustomers();

  return (
    <main>
      <h1 className="text-3xl font-bold mb-4">
        New Invoice
      </h1>

      <form
        //Server action for creating new invoice
        action={createInvoiceAction}
        className="max-w-md"
      >
        <div className="mb-4">
          <label className="block mb-1">
            Invoice Number
          </label>

          <input
            name="invoiceNumber"
            required
            className="border rounded w-full p-2"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Reference Number
          </label>

          <input
            name="referenceNumber"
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
              Select Customer
            </option>

            {customers.map((customer) => (
              <option
                key={customer.id}
                value={customer.id}
              >
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1">
            Due Date
          </label>

          <input
            type="date"
            name="dueDate"
            required
            className="border rounded w-full p-2"
          />
        </div>

        <button
          type="submit"
          className="border px-4 py-2 rounded"
        >
          Save
        </button>
      </form>
    </main>
  );
}