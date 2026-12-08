import { z } from "zod";

// One order inquiry as the form sends it. Shared by the form and the server.
export const orderInquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  contact: z.string().trim().min(2, "Please tell us how to reach you").max(255, "That is too long"),
  product: z.string().trim().max(150).optional(),
  quantity: z.string().trim().max(60, "That is too long").optional(),
  message: z.string().trim().max(2000, "Message is too long").optional(),
});

export type OrderInquiry = z.infer<typeof orderInquirySchema>;
