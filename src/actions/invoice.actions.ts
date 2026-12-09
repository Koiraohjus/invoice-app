"use server"
import { redirect } from "next/navigation"
import { createInvoice } from "@/services/invoice.service"

export async function createInvoiceAction(
  formData: FormData
) {
  const invoiceNumber = formData.get("invoiceNumber") as string
  const referenceNumber = formData.get("referenceNumber") as string
  const customerId = Number(formData.get("customerId"))
  const dueDate = new Date(formData.get("dueDate") as string)

  await createInvoice(
    invoiceNumber, // formData.get("invoiceNumber") as string
    referenceNumber,
    customerId,
    dueDate
  );
  //Back to invoices page
  redirect("/invoices");
}