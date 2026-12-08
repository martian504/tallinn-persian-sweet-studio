import { createServerFn } from "@tanstack/react-start";
import { orderInquirySchema } from "./orders.schema";
import { saveOrderInquiry } from "./orders.server";

export const submitOrderInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => orderInquirySchema.parse(d))
  .handler(async ({ data }) => {
    await saveOrderInquiry(data);
    return { ok: true };
  });
