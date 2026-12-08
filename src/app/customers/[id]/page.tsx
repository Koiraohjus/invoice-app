import { getCustomerById } from "@/services/customer.service"
import Link from "next/link";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CustomerPage(
  { params }: Props
) {
  const { id } = await params;

  const customer =
    await getCustomerById(Number(id));

  if (!customer) {
    return <h1>Customer not found</h1>;
  }

  return (
    <main>
      <h1>{customer.name}</h1>

      <p>{customer.company}</p>
      <p>{customer.email}</p>
      <p>{customer.phone}</p>
      <Link href={`/customers/${customer.id}/edit`}>
        Edit Customer
      </Link>
    </main>
  );
}