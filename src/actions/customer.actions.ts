"use server";
import { redirect } from "next/navigation"
import {
  createCustomer,
  updateCustomer,
} from "@/services/customer.service"

export async function createCustomerAction(
  formData: FormData // TypeScript specific definition
) {
  //Get data from create new customer form
  const name = formData.get("name") as string
  const company = formData.get("company") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  // Call function from service to create new customer
  await createCustomer(
    name,  // formData.get("name") as string
    company,
    email,
    phone
  );
  //Back to customers page
  redirect("/customers");
}

export async function updateCustomerAction(
  id: number,
  formData: FormData
) {
  const name = formData.get("name") as string;
  const company = formData.get("company") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  //Call function from service to update customer info.
  await updateCustomer(
    id,
    name,
    company,
    email,
    phone
  );

  redirect("/customers");
}