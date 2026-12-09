"use server";

import { redirect } from "next/navigation";
import { createQuoteItem } from "@/services/quoteItem.service";

export async function createQuoteItemAction(
  quoteId: number,
  formData: FormData
) {
  const description =
    formData.get("description") as string;

  const quantity = Number(
    formData.get("quantity")
  );

  const unitPrice = Number(
    formData.get("unitPrice")
  );
  //Call function from service to create qute
  await createQuoteItem(
    description,
    quantity,
    unitPrice,
    quoteId
  );

  redirect(`/quotes/${quoteId}`);
}