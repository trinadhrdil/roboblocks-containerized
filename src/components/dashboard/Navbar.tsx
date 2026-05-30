"use client"

import Image from "next/image";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname()
  return (
    <div className={`p-4 px-20 border-b ${pathname !== "/editor" && "fixed top-0 left-0 right-0"}  z-10 bg-background/50 backdrop-blur-lg`}>
      <div className="flex items-center gap-3">
        <Image src={"/logo.png"} alt="logo" width={30} height={30} />
        <div className="text-xl font-semibold">
          Robo<span className="text-cyan-500">Blocks</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
