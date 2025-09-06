import { Navigate } from "react-router";
import { type JSX } from "react";
import { authClient } from "../../lib/utilities/authClient";
import { useHasPermission } from "../../hooks/useHasPermission";

export default function ProtectedRoute({
  permissions,
  redirectPath = "/",
  children,
}: {
  permissions?: Record<string, string[]>;
  redirectPath?: string;
  children: JSX.Element;
}) {
  const session = authClient.useSession();
  const { hasAccess, isLoading } = useHasPermission(permissions ?? {});

  if (session?.data?.user) return <Navigate to="/" />;
  if (isLoading) return null; // or show a spinner
  if (!hasAccess) return <Navigate to={redirectPath} />;

  return <>{children}</>;
}
