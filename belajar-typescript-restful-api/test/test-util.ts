import { Address, Contact, User } from "@prisma/client";
import { prismaClient } from "../src/application/database";
import bcrypt from "bcrypt";

export class UserTest {
  static async delete() {
    await prismaClient.user.deleteMany({
      where: {
        username: 'test'
      }
    })
  }

  static async create() {
    await prismaClient.user.create({
      data: {
        username: 'test',
        password: await bcrypt.hash('test', 10),
        name: 'test',
        token: 'test'
      }
    });
  }

  static async get(): Promise<User> {
    const user = await prismaClient.user.findFirst({
      where: {
        username: 'test'
      }
    });
    if (!user) {
      throw new Error('User test not found');
    }
    return user;
  }
}

export class ContactTest {
  static async create() {
    await prismaClient.contact.create({
      data: {
        first_name: 'test',
        last_name: 'test',
        email: 'test@example.com',
        phone: '1234567890',
        username: 'test'
      }
    });
  }

  static async get(): Promise<Contact> {
    const contact = await prismaClient.contact.findFirst({
      where: {
        username: 'test'
      }
    });
    if (!contact) {
      throw new Error('Contact test not found');
    }
    return contact;
  }

  static async deleteAll() {
    await prismaClient.contact.deleteMany({
      where: {
        username: 'test'
      }
    });
  }
}

export class AddressTest {
  static async deleteAll() {
    await prismaClient.address.deleteMany({
      where: {
        contact: { username: 'test' }
      }
    });
  }

  static async create() {
    const contact = await ContactTest.get();
    await prismaClient.address.create({
      data: {
        contact_id: contact.id,
        street: 'test',
        city: 'test',
        province: 'TS',
        country: 'test',
        postal_code: '12345',
      }
    });
  }

  static async get(): Promise<Address> {
    const address = await prismaClient.address.findFirst({
      where: {
        contact: { username: 'test' }
      }
    });

    if (!address) {
      throw new Error('Address test not found');
    }

    return address;
  }
}