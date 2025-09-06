import { useState, useEffect } from "react";
import { authClient } from "../lib/utilities/authClient";

type Permissions = Record<string, string[]>;

export function useHasPermission(permissions: Permissions) {
  const session = authClient.useSession();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    if (!session?.data?.user?.id) {
      setHasAccess(false);
      return;
    }

    let active = true;
    async function checkPermissions() {
      try {
        const result = await authClient.admin.hasPermission({
          userId: session?.data?.user.id,
          permissions,
        });
        if (active) setHasAccess(result?.data?.success ?? false);
      } catch (err) {
        console.error("Permission check failed", err);
        if (active) setHasAccess(false);
      }
    }

    checkPermissions();

    return () => {
      active = false; // prevents state updates after unmount
    };
  }, [session?.data?.user?.id, permissions]);

  return { hasAccess, isLoading: hasAccess === null };
}
