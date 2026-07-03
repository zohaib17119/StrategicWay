import React from "react";
import { useAuth } from "src/hooks/useAuth";

const Index = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles: string[];
  permissions?: string[];
}) => {
    const { user } = useAuth();

  // @ts-ignore: Ignoring TSLint Warnings
  if (!allowedRoles?.includes(user?.role_code)) return null;

  return <>{children}</>;
};

export default Index;
