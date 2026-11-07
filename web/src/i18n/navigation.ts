import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware replacements for next/link and next/navigation: links keep the
// visitor in their language, and usePathname() returns the path without it.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
