export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Ministry", href: "/ministry" },
  { label: "Prayer Request", href: "/prayer-card" },
  { label: "Teaching", href: "/teaching" },
  { label: "Devotionals", href: "/devotionals" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
];
