import type { IconName } from "./Icon";

export interface NavItem {
  to: string;
  label: string;
  icon: IconName;
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/home", label: "Home", icon: "home" },
  { to: "/chapters", label: "Chapters", icon: "book" },
  { to: "/playground", label: "My Python", icon: "sparkles" },
  { to: "/practice", label: "Practice", icon: "code" },
  { to: "/skilltree", label: "Skill Tree", icon: "tree" },
  { to: "/boss", label: "Boss Level", icon: "gamepad" },
  { to: "/profile", label: "Profile", icon: "user" },
];

// Mobile bar keeps five tabs: Home, Chapters, My Python, Practice, Profile.
export const BOTTOM_ITEMS: NavItem[] = NAV_ITEMS.filter((item) =>
  ["/home", "/chapters", "/playground", "/practice", "/profile"].includes(
    item.to,
  ),
);

export function isNavActive(pathname: string, to: string): boolean {
  if (to === "/chapters")
    return pathname === "/chapters" || pathname.startsWith("/chapter/");
  return pathname === to || pathname.startsWith(`${to}/`);
}
