"use client";

import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const SidebarLink = ({
  link,
  title,
}: {
  link: string;
  title: string;
}) => {
  const pathname = usePathname();
  const isActive = pathname === link;

  return (
    <SidebarMenuItem key={title}>
      <SidebarMenuButton asChild isActive={isActive}>
        <Link href={link}>{title}</Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
