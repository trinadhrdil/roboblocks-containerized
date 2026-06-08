"use client";

import { useEffect, useState } from "react";
import keycloak from "../lib/keycloak";
import AccessDenied from "../components/AccessDenied";
import { Loader } from "lucide-react";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    const init = async () => {
      await keycloak.init({
        onLoad: "login-required",
      });

      const isRoboBlocksUser =
        keycloak.tokenParsed?.realm_access?.roles?.includes("roboblocks-user");

      setHasAccess(!!isRoboBlocksUser);
    };

    init();
  }, []);

  if (hasAccess === null) {
    return (
      <div className="flex items-center justify-center gap-2 h-screen">
        <Loader size={40} className="animate-spin" /> Checking Authentication...
      </div>
    );
  }

  if (hasAccess === false) {
    return <AccessDenied />;
  }

  return <>{children}</>;
}
