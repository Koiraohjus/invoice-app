import { prisma } from "@/lib/prisma";

export async function createQuoteItem(
  description: string,
  quantity: number,
  unitPrice: number,
  quoteId: number
) {
  return prisma.quoteItem.create({
    data: {
      description,
      quantity,
      unitPrice,
      quoteId,
    },
  });
}
