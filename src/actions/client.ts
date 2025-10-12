import { auth } from "@/lib/auth";
import { createSafeActionClient } from "next-safe-action";
import { headers } from "next/headers";

// not authenticated
export const actionClient = createSafeActionClient();

// authenticated
export const authActionClient = actionClient.use(async ({ next }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    throw new Error("Unauthorized");
  }

  return next({
    ctx: {
      userId: session.user.id,
    },
  });
});
