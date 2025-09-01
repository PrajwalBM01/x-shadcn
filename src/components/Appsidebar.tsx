import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import X from "@/app/icon/X";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Bell,
  Calendar,
  CircleEllipsisIcon,
  Dot,
  EllipsisIcon,
  Home,
  Inbox,
  Mail,
  Search,
  Settings,
  User,
  Users,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import Grok from "@/app/icon/Grok";
import VerfiedOrgs from "@/app/icon/VerfiedOrgs";

const Appsidebar = () => {
  const items = [
    {
      title: "Home",
      url: "#",
      icon: Home,
    },
    {
      title: "Search",
      url: "#",
      icon: Search,
    },
    {
      title: "Notification",
      url: "#",
      icon: Bell,
    },
    {
      title: "Message",
      url: "#",
      icon: Mail,
    },
    {
      title: "Grok",
      url: "#",
      icon: Grok,
    },
    {
      title: "Premium",
      url: "#",
      icon: X,
    },
    {
      title: "Communities",
      url: "#",
      icon: Users,
    },
    {
      title: "Verfied Orgs",
      url: "#",
      icon: VerfiedOrgs,
    },
    {
      title: "Profile",
      url: "#",
      icon: User,
    },
  ];
  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarHeader>
        <SidebarMenuButton>
          <X />
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild size={"lg"}>
                    <a href={item.url}>
                      <item.icon />
                      <span className="text-lg">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <SidebarMenuButton asChild size={"lg"}>
                    <div>
                      <CircleEllipsisIcon className="size-20" />
                      <p className="text-lg"> More</p>
                    </div>
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent></DropdownMenuContent>
              </DropdownMenu>
              <Button className="rounded-full text-lg py-6">Post</Button>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuButton asChild>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant={"ghost"} className="py-2">
                <Avatar>
                  <AvatarImage src="https://pbs.twimg.com/profile_images/1929797598703243267/gxCxC7GT_400x400.jpg" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="flex justify-between w-full items-center-safe">
                  <div>
                    <h1>Prajwal B M</h1>
                    <p className="text-neutral-500 text-xs">@xshadowdev</p>
                  </div>
                  <EllipsisIcon />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Theme</DropdownMenuItem>
              <DropdownMenuItem>Add an existing account</DropdownMenuItem>
              <DropdownMenuItem>Logout @xshadowdev</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
};

export default Appsidebar;
