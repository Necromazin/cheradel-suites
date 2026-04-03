import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createBooking, getAllBookings } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  bookings: router({
    submit: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1, "Full name is required"),
          email: z.string().email("Valid email is required"),
          phone: z.string().min(1, "Phone number is required"),
          checkInDate: z.date(),
          checkOutDate: z.date(),
          roomPreference: z.string().min(1, "Room preference is required"),
          specialRequests: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const booking = await createBooking({
            fullName: input.fullName,
            email: input.email,
            phone: input.phone,
            checkInDate: input.checkInDate,
            checkOutDate: input.checkOutDate,
            roomPreference: input.roomPreference,
            specialRequests: input.specialRequests || null,
          });

          if (booking) {
            await notifyOwner({
              title: "New Booking Inquiry",
              content: `New booking inquiry from ${input.fullName}\n\nEmail: ${input.email}\nPhone: ${input.phone}\nRoom: ${input.roomPreference}\nCheck-in: ${input.checkInDate.toLocaleDateString()}\nCheck-out: ${input.checkOutDate.toLocaleDateString()}\n\nSpecial Requests: ${input.specialRequests || "None"}`,
            });
          }

          return { success: true, booking };
        } catch (error) {
          console.error("Error submitting booking:", error);
          throw error;
        }
      }),
    list: publicProcedure.query(async () => {
      return await getAllBookings();
    }),
  }),
});

export type AppRouter = typeof appRouter;
