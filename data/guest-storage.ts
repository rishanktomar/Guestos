import getMongoClient from "@/lib/mongodb";
import { ObjectId, OptionalId } from "mongodb";
import { Guest } from "@/types";
import { guests as initialGuests } from "@/data/guests";

type GuestDocument = Guest & { _id?: ObjectId };

let fallbackGuests: Guest[] = initialGuests.map((guest) => ({ ...guest }));
let fallbackInitialized = false;

function cloneGuest(guest: Guest): Guest {
  return { ...guest };
}

function cloneGuests(guests: Guest[]): Guest[] {
  return guests.map((guest) => cloneGuest(guest));
}

async function getGuestCollection() {
  try {
    const client = await getMongoClient();
    const db = client.db();
    return db.collection<GuestDocument>("guests");
  } catch {
    return null;
  }
}

async function initializeGuestsIfEmpty() {
  const collection = await getGuestCollection();
  if (!collection) {
    if (!fallbackInitialized) {
      fallbackGuests = initialGuests.map((guest) => ({ ...guest }));
      fallbackInitialized = true;
    }
    return;
  }

  const count = await collection.countDocuments();
  if (count === 0 && initialGuests.length > 0) {
    await collection.insertMany(initialGuests as OptionalId<GuestDocument>[]);
  }
}

export async function readGuestDb(): Promise<Guest[]> {
  const collection = await getGuestCollection();
  if (!collection) {
    if (!fallbackInitialized) {
      fallbackGuests = initialGuests.map((guest) => ({ ...guest }));
      fallbackInitialized = true;
    }
    return cloneGuests(fallbackGuests);
  }

  await initializeGuestsIfEmpty();
  const guests = await collection.find().sort({ _id: -1 }).toArray();
  return guests.map(({ _id, ...guest }) => guest as Guest);
}

export async function getGuestById(id: string) {
  const collection = await getGuestCollection();
  if (!collection) {
    const guest = fallbackGuests.find((item) => item.id === id);
    return guest ? cloneGuest(guest) : null;
  }

  const guest = await collection.findOne({ id });
  if (!guest) return null;
  const { _id, ...rest } = guest;
  return rest as Guest;
}

export async function createGuest(guest: Guest) {
  const collection = await getGuestCollection();
  if (!collection) {
    if (fallbackGuests.some((item) => item.id === guest.id)) {
      throw new Error(`Guest with id ${guest.id} already exists`);
    }
    fallbackGuests = [cloneGuest(guest), ...fallbackGuests];
    fallbackInitialized = true;
    return cloneGuest(guest);
  }

  const existing = await collection.findOne({ id: guest.id });
  if (existing) {
    throw new Error(`Guest with id ${guest.id} already exists`);
  }
  await collection.insertOne(guest as GuestDocument);
  return guest;
}

export async function updateGuestById(id: string, updates: Partial<Guest>) {
  const collection = await getGuestCollection();
  if (!collection) {
    const existingIndex = fallbackGuests.findIndex((guest) => guest.id === id);
    if (existingIndex === -1) return null;

    fallbackGuests[existingIndex] = {
      ...fallbackGuests[existingIndex],
      ...updates,
    };
    return cloneGuest(fallbackGuests[existingIndex]);
  }

  const existing = await collection.findOne({ id });
  if (!existing) return null;
  await collection.updateOne({ id }, { $set: updates });
  return getGuestById(id);
}

export async function deleteGuestById(id: string) {
  const collection = await getGuestCollection();
  if (!collection) {
    const beforeLength = fallbackGuests.length;
    fallbackGuests = fallbackGuests.filter((guest) => guest.id !== id);
    return fallbackGuests.length < beforeLength;
  }

  const result = await collection.deleteOne({ id });
  return result.deletedCount === 1;
}
