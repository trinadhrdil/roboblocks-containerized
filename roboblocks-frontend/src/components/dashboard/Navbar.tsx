"use client";

import keycloak from "@/src/lib/keycloak";
import Image from "next/image";
import { usePathname } from "next/navigation";
import DropdownNavbarMenu from "./DropdownNavbarMenu";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, PanelRightClose, PanelRightOpen } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

const Navbar = () => {
  const { state, toggleSidebar } = useSidebar();

  const isAuthenticated = keycloak?.authenticated;
  const [user, setUser] = useState<any>();

  const RoboblocksUser =
    keycloak.tokenParsed?.realm_access?.roles.includes("roboblocks-user");

  useEffect(() => {
    const u = async () => {
      if (!keycloak?.authenticated) return;

      const user = await keycloak?.loadUserProfile();
      setUser(user);
    };
    u();
  }, []);

  const handleLogin = async () => {
    try {
      if (!keycloak) return;
      await keycloak?.login({ redirectUri: "http://localhost:5173" });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSignUp = async () => {
    try {
      if (!keycloak) return;
      await keycloak?.login({
        redirectUri: "http://localhost:5173",
        action: "register",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    try {
      await keycloak?.logout();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className={`p-3 pe-20 border-b flex items-center justify-between z-10 bg-background/50 backdrop-blur-lg`}
    >
      <Button variant="ghost" onClick={() => toggleSidebar()}>
        {state === "expanded" ? <PanelRightOpen /> : <PanelRightClose />}
      </Button>
      {/* <div className="flex items-center w-full gap-2 ms-10">
        <Image src={"/logo.png"} alt="logo" width={35} height={35} />

        <div className="flex flex-col justify-center h-full">
          <span className="text-base leading-4">
            Robo<span className="text-cyan-600">Blocks</span>
          </span>
          <span className="text-xs leading-3 text-muted-foreground">
            by RoboDynamics
          </span>
        </div>
      </div> */}

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <DropdownNavbarMenu user={user} handleLogout={handleLogout} />
        ) : (
          <div className="flex items-center gap-2">
            <Button
              onClick={handleLogin}
              size="lg"
              variant="outline"
              className="rounded-full px-4"
            >
              Login
            </Button>
            <Button
              onClick={handleSignUp}
              size="lg"
              variant="outline"
              className="rounded-full px-4"
            >
              SignUp
            </Button>
          </div>
        )}
        {/* <Button
            variant="outline"
            size="lg"
            className="rounded-full bg-linear-to-r from-indigo-500 to-teal-500 px-4 text-white"
          >
            Labs/Store <ArrowUpRight />
          </Button> */}
        {isAuthenticated && RoboblocksUser && (
          <Link href="http://localhost:5173" target="_blank">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full bg-linear-to-r from-indigo-500 to-teal-500 px-4 text-white"
            >
              RoboDynamics
              <ArrowUpRight />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
