import { prisma } from "@/lib/prisma";
// Select all from customer
export async function getCustomers() {
  return prisma.customer.findMany();
}

export async function getCustomerById(
  id: number
) {
  return prisma.customer.findUnique({
    where: {
      id,
    },
  });
}

export async function createCustomer(
  name: string,
  company: string,
  email: string,
  phone: string
) {
  return prisma.customer.create({
    data: {
      name,
      company,
      email,
      phone,
    },
  });
}

export async function updateCustomer(
  id: number,
  name: string,
  company: string,
  email: string,
  phone: string
) {
  return prisma.customer.update({
    where: {
      id,
    },
    data: {
      name,
      company,
      email,
      phone,
    },
  });
}