export type NavLink = {
  href: string;
  label: string;
  hasDropdown?: boolean;
};

export const navLinks: NavLink[] = [
  { href: "/design", label: "Design", hasDropdown: true },
  { href: "/software", label: "Software", hasDropdown: true },
  { href: "/websites", label: "Websites" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];
