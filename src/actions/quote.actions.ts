"use server";

import { redirect } from "next/navigation";
import { createQuote } from "@/services/quote.service";
//Create new quote
export async function createQuoteAction(
  formData: FormData
) {
  const title = formData.get("title") as string;

  const customerId = Number(
    formData.get("customerId")
  );
  //Create quete through service with customer id
  await createQuote(
    title,
    customerId
  );
  //Back to quotes page
  redirect("/quotes");
}