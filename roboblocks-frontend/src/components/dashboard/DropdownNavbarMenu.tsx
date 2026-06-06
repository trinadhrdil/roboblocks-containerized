import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { LogOutIcon } from "lucide-react"


const DropdownNavbarMenu = ({
  user,
  handleLogout,
}: {
  user: any
  handleLogout: () => void
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar size="lg">
            <AvatarImage src={user?.photo} alt="shadcn" />
            <AvatarFallback>{user?.firstName[0]}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-50 bg-indigo-900/10 backdrop-blur-lg">
        <DropdownMenuGroup>
          <div className="p-2 flex items-center gap-2">
            <div>
              <Avatar>
                <AvatarImage src={user?.photo} alt="shadcn" />
                <AvatarFallback>{user?.firstName[0]}</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <h1 className="text-sm font-semibold">{user?.firstName}{" "}{user?.lastName}</h1>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </div>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOutIcon />
          Log Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default DropdownNavbarMenu
