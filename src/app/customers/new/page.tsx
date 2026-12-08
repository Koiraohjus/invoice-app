import { createCustomerAction } from "@/actions/customer.actions";

export default function NewCustomerPage() {
  return (
    <main>
      <h1>New Customer</h1>

      <form action={createCustomerAction}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            required
          />
        </div>

        <div>
          <label>Company</label>
          <input
            type="text"
            name="company"
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
          />
        </div>

        <div>
          <label>Phone</label>
          <input
            type="text"
            name="phone"
          />
        </div>

        <button type="submit">
          Save
        </button>
      </form>
    </main>
  );
}