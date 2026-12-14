import Link from "next/link";
import { LogoMark } from "./logo-mark";
import { Wordmark } from "./wordmark";

// Just the logo, linking home. It scrolls away with the page: there is
// nothing in it worth keeping on screen.
export function SiteHeader() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-6xl items-center px-5 sm:px-8">
      <Link
        href="/"
        className="lm-hover -mx-2 flex items-center gap-2.5 rounded-full px-2 py-1.5"
      >
        <LogoMark className="h-5 w-auto" />
        <Wordmark className="text-[1.375rem]" />
      </Link>
    </header>
  );
}
