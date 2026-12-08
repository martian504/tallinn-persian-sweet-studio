// Created by the Lovable Auth integration. Edit to tune SDK options; it is
// only re-created when deleted.
import { createAuthServer, type AuthServer } from "@lovable.dev/lovable-auth-js/server";

import { AUTH_SETUP } from "@/integrations/auth/setup";

let instance: AuthServer | null = null;

// Gives a role to someone who was invited by email before they had an account.
// An invitation is used once, so a role that is later removed does not come back.
async function applyInvitations(user: { id: string; email?: string }): Promise<void> {
  if (!user.email) return;
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: invitations, error } = await supabaseAdmin
      .from("invitations")
      .select("id, role")
      .is("used_at", null)
      .ilike("email", user.email.replace(/[\\%_]/g, "\\$&"));
    if (error) throw new Error(error.message);
    for (const invitation of invitations) {
      const { error: roleError } = await supabaseAdmin
        .from("user_roles")
        .upsert(
          { user_id: user.id, role: invitation.role },
          { onConflict: "user_id,role", ignoreDuplicates: true },
        );
      if (roleError) throw new Error(roleError.message);
      await supabaseAdmin
        .from("invitations")
        .update({ used_at: new Date().toISOString() })
        .eq("id", invitation.id);
    }
  } catch (error) {
    console.error("Could not apply invitations", error);
  }
}

export function getAuth(): AuthServer {
  if (!instance) {
    instance = createAuthServer({
      setup: AUTH_SETUP,
      trustRequestOrigin: true,
      errorURL: "/sign-in",
      hooks: {
        session: {
          create: {
            before: async ({ user }) => {
              await applyInvitations(user);
            },
          },
        },
      },
    });
  }
  return instance;
}
