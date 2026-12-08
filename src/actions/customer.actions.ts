"use server";
import { redirect } from "next/navigation";

import {
  createCustomer,
  updateCustomer,
} from "@/services/customer.service";

export async function createCustomerAction(
  formData: FormData
) {
  const name = formData.get("name") as string;
  const company = formData.get("company") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  await createCustomer(
    name,
    company,
    email,
    phone
  );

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

  await updateCustomer(
    id,
    name,
    company,
    email,
    phone
  );

  redirect("/customers");
}