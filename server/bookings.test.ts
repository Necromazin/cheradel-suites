import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database and notification functions
vi.mock("./db", () => ({
  createBooking: vi.fn(async (booking) => ({
    id: 1,
    ...booking,
    createdAt: new Date(),
  })),
  getAllBookings: vi.fn(async () => []),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn(async () => true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("bookings.submit", () => {
  let ctx: TrpcContext;

  beforeEach(() => {
    ctx = createPublicContext();
    vi.clearAllMocks();
  });

  it("should submit a valid booking inquiry", async () => {
    const caller = appRouter.createCaller(ctx);

    const bookingData = {
      fullName: "John Doe",
      email: "john@example.com",
      phone: "+63 123 456 7890",
      checkInDate: new Date("2026-04-10"),
      checkOutDate: new Date("2026-04-12"),
      roomPreference: "standard",
      specialRequests: "Early check-in preferred",
    };

    const result = await caller.bookings.submit(bookingData);

    expect(result.success).toBe(true);
    expect(result.booking).toBeDefined();
    expect(result.booking?.fullName).toBe("John Doe");
    expect(result.booking?.email).toBe("john@example.com");
  });

  it("should reject booking with invalid email", async () => {
    const caller = appRouter.createCaller(ctx);

    const invalidBooking = {
      fullName: "Jane Doe",
      email: "invalid-email",
      phone: "+63 123 456 7890",
      checkInDate: new Date("2026-04-10"),
      checkOutDate: new Date("2026-04-12"),
      roomPreference: "family",
      specialRequests: "",
    };

    await expect(caller.bookings.submit(invalidBooking)).rejects.toThrow();
  });

  it("should reject booking with empty full name", async () => {
    const caller = appRouter.createCaller(ctx);

    const invalidBooking = {
      fullName: "",
      email: "test@example.com",
      phone: "+63 123 456 7890",
      checkInDate: new Date("2026-04-10"),
      checkOutDate: new Date("2026-04-12"),
      roomPreference: "deluxe",
      specialRequests: "",
    };

    await expect(caller.bookings.submit(invalidBooking)).rejects.toThrow();
  });

  it("should reject booking with empty phone number", async () => {
    const caller = appRouter.createCaller(ctx);

    const invalidBooking = {
      fullName: "John Doe",
      email: "john@example.com",
      phone: "",
      checkInDate: new Date("2026-04-10"),
      checkOutDate: new Date("2026-04-12"),
      roomPreference: "standard",
      specialRequests: "",
    };

    await expect(caller.bookings.submit(invalidBooking)).rejects.toThrow();
  });

  it("should accept booking with optional special requests", async () => {
    const caller = appRouter.createCaller(ctx);

    const bookingData = {
      fullName: "Alice Smith",
      email: "alice@example.com",
      phone: "+63 987 654 3210",
      checkInDate: new Date("2026-04-15"),
      checkOutDate: new Date("2026-04-17"),
      roomPreference: "family",
    };

    const result = await caller.bookings.submit(bookingData);

    expect(result.success).toBe(true);
    expect(result.booking).toBeDefined();
  });

  it("should handle all room preference types", async () => {
    const caller = appRouter.createCaller(ctx);
    const roomTypes = ["standard", "family", "deluxe"];

    for (const roomType of roomTypes) {
      const result = await caller.bookings.submit({
        fullName: "Test User",
        email: "test@example.com",
        phone: "+63 123 456 7890",
        checkInDate: new Date("2026-04-10"),
        checkOutDate: new Date("2026-04-12"),
        roomPreference: roomType,
      });

      expect(result.success).toBe(true);
      expect(result.booking?.roomPreference).toBe(roomType);
    }
  });
});

describe("bookings.list", () => {
  let ctx: TrpcContext;

  beforeEach(() => {
    ctx = createPublicContext();
    vi.clearAllMocks();
  });

  it("should retrieve list of bookings", async () => {
    const caller = appRouter.createCaller(ctx);

    const result = await caller.bookings.list();

    expect(Array.isArray(result)).toBe(true);
  });
});
