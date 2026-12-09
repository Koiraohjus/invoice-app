import { prisma } from "@/lib/prisma";
// Select all from customer table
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
  //Add new customer to PostgreSQL table
  return prisma.customer.create({
    data: {
      name, //name = name
      company,
      email,
      phone,
    },
  });
}
//Update customer in database
export async function updateCustomer(
  id: number,
  name: string,
  company: string,
  email: string,
  phone: string
) {
  //Update customer according to customer id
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