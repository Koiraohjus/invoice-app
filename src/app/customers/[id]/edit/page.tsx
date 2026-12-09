import {
  updateCustomerAction,
} from "@/actions/customer.actions";

import {
  getCustomerById,
} from "@/services/customer.service";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditCustomerPage(
  { params }: Props
) {
  const { id } = await params;
  //Get customer from data base throug customer service
  const customer = await getCustomerById(Number(id));

  if (!customer) {
    return <h1>Customer not found</h1>;
  }
  const customerId = customer.id;
  async function updateAction(
    formData: FormData
  ) {
    "use server";
    //Server action for updating customer.
    await updateCustomerAction(
      customerId,
      formData
    );
  }

  return (
    <main>
      <h1>Edit Customer</h1>
      <form action={updateAction}>
        <div>
          <label>Name</label>
          <input
            name="name"
            defaultValue={customer.name}
          />
        </div>

        <div>
          <label>Company</label>
          <input
            name="company"
            defaultValue={customer.company ?? ""}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            name="email"
            defaultValue={customer.email ?? ""}
          />
        </div>

        <div>
          <label>Phone</label>
          <input
            name="phone"
            defaultValue={customer.phone ?? ""}
          />
        </div>

        <button type="submit">
          Save
        </button>
      </form>
    </main>
  );
}