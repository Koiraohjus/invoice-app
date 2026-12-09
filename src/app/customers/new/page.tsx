import { createCustomerAction } from "@/actions/customer.actions";
import Link from "next/link";

export default function NewCustomerPage() {
  return (
    <main>
      <h1>New Customer</h1>
      {/* Call server action for creating new customer*/}
      <form 
        action={createCustomerAction}
        className="max-w-md">
        <div className="mb-4">
          <label
            className="block mb-1">
              Name
          </label>
          <input
            type="text"
            name="name"
            required
            className="border rounded w-full p-2"
          />
        </div>
        <div>
          <label>Company</label>
          <input
            type="text"
            name="company"
            className="border rounded w-full p-2"
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="border rounded w-full p-2"
          />
        </div>
        <div>
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            className="border rounded w-full p-2"
          />
        </div>
        <button 
          type="submit"
          className="border rounded px-4 py-2">
          Save
        </button>
      </form>
      <div>
      </div>
    </main>
  );
}