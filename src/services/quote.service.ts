import { prisma } from "@/lib/prisma";

export async function createQuote(
  title: string,
  customerId: number
) {
  return prisma.quote.create({
    data: {
      title,
      customerId,
    },
  });
}

export async function getQuotes() {
  return prisma.quote.findMany({
    include: {
      customer: true,
    },
  });
}

export async function getQuoteById(
  id: number
) {
  return prisma.quote.findUnique({
    where: {
      id,
    },
    include: {
      customer: true,
      items: true,
    },
  });
}