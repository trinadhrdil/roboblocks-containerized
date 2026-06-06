"use client"

import keycloak from "@/src/lib/keycloak";
import Image from "next/image";
import { usePathname } from "next/navigation";
import DropdownNavbarMenu from "./DropdownNavbarMenu";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname()

    const isAuthenticated = keycloak?.authenticated
  const [user, setUser] = useState<any>()

  const RoboblocksUser = keycloak.tokenParsed?.realm_access?.roles.includes("roboblocks-user")

  console.log(user)

  console.log(keycloak)

  useEffect(() => {
    const u = async () => {
      if (!keycloak?.authenticated) return

      const user = await keycloak?.loadUserProfile()
      setUser(user)
    }
    u()
  }, [])

  const handleLogin = async () => {
    try {
      if (!keycloak) return
      await keycloak?.login({ redirectUri: "http://localhost:5173" })
    } catch (error) {
      console.error(error)
    }
  }

  const handleSignUp = async () => {
    try {
      if (!keycloak) return
      await keycloak?.login({
        redirectUri: "http://localhost:5173",
        action: "register",
      })
    } catch (error) {
      console.error(error)
    }
  }

  const handleLogout = async () => {
    try {
      await keycloak?.logout()
    } catch (error) {
      console.error(error)
    }
  }


  return (
    <div className={`p-3 px-20 border-b flex items-center justify-between ${pathname !== "/editor" && "fixed top-0 left-0 right-0"}  z-10 bg-background/50 backdrop-blur-lg`}>
      <div className="flex items-center gap-3">
        <Image src={"/logo.png"} alt="logo" width={30} height={30} />
        <div className="text-xl font-semibold">
          Robo<span className="text-cyan-600">Blocks</span>
        </div>
      </div>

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
            <Link href="http://localhost:5173">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full bg-linear-to-r from-indigo-500 to-teal-500 px-4 text-white"
              >
                RoboDynamics<ArrowUpRight />
              </Button>
            </Link>
          )}
        </div>
    </div>
  );
};

export default Navbar;
