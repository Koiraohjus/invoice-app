import { prisma } from "@/lib/prisma";

export async function getInvoices() {
  return prisma.invoice.findMany({
    include: {
      customer: true,
    },
  });
}

export async function createInvoice(
  invoiceNumber: string,
  referenceNumber: string,
  customerId: number,
  dueDate: Date
) {
  return prisma.invoice.create({
    data: {
      invoiceNumber,
      referenceNumber,
      customerId,
      dueDate,
    },
  })
}