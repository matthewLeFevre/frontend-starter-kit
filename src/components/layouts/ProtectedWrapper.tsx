import { type ReactNode } from "react";
import { useHasPermission } from "../../hooks/useHasPermission";

export default function ProtectedWrapper({
  permissions,
  children,
}: {
  permissions: Record<string, string[]>;
  children: ReactNode;
}) {
  const { hasAccess, isLoading } = useHasPermission(permissions);

  if (isLoading) return null; // or show a spinner
  if (!hasAccess) return null;

  return <>{children}</>;
}
