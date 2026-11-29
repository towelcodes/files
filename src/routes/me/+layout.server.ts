import type { PageServerLoad } from "../v/[file]/$types";
import { verifySession } from "$lib/server/session";
import { DISCORD_SESSION_SECRET } from "$env/static/private";
import { error } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ params, cookies, request, platform }) => {
  const user = await verifySession(
    cookies.get("session"),
    DISCORD_SESSION_SECRET,
  )

  if (!user) {
    error(401, {
      message: "Unauthorized",
      friendly_message: "You need to be logged in to do that."
    });
  }
};
