export type NavDropdownItem = {
  href: string;
  label: string;
};

export type NavLink = {
  href: string;
  label: string;
  dropdownItems?: NavDropdownItem[];
};

export const navLinks: NavLink[] = [
  {
    href: "/design",
    label: "Design",
    dropdownItems: [
      { href: "/design#branding", label: "Branding" },
      { href: "/design#business-materials", label: "Business Materials" },
      { href: "/design#digital-print", label: "Digital & Print" },
    ],
  },
  { href: "/software", label: "Software" },
  { href: "/websites", label: "Websites" },
  {
    href: "/portfolio",
    label: "Portfolio",
    dropdownItems: [
      { href: "/portfolio", label: "Websites" },
      { href: "/portfolio/software", label: "Software & Apps" },
    ],
  },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];
