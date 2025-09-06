import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";
import getConfig from "./config";
export const authClient = createAuthClient({
  baseURL: getConfig("betterAuthUrl"),
  fetchOptions: {
    credentials: "include",
  },
  plugins: [adminClient()]
})

export const useSession = authClient.useSession;