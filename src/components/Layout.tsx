import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import type { ReactNode } from "react";
import { withBase } from "@/lib/basePath";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
];

type LayoutProps = {
  children: ReactNode;
  title?: string;
  description?: string;
};

export default function Layout({ children, title, description }: LayoutProps) {
  const router = useRouter();
  const pageTitle = title ? `${title} · Quiet Notes` : "Quiet Notes";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        {description ? <meta name="description" content={description} /> : null}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={withBase("/favicon.png")} type="image/png" />
        <link rel="apple-touch-icon" href={withBase("/favicon.png")} />
      </Head>

      <div className="flex min-h-screen flex-col">
        <header className="border-b border-ink-200/80 bg-white/70 backdrop-blur-md">
          <div className="container-page flex items-center justify-between py-5">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-serif text-xl font-semibold tracking-tight text-ink-900"
            >
              <img
                src={withBase("/logo.png")}
                alt="Quiet Notes"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-ink-200/80 bg-ink-900 object-cover shadow-sm"
              />
              Quiet Notes
            </Link>
            <nav className="flex gap-1 sm:gap-2">
              {nav.map((item) => {
                const path = router.pathname.replace(/\/$/, "") || "/";
                const href = item.href.replace(/\/$/, "") || "/";
                const active =
                  href === "/"
                    ? path === "/"
                    : path === href || path.startsWith(`${href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                      active
                        ? "bg-ink-900 text-white"
                        : "text-ink-700 hover:bg-ink-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>

        <main className="container-page flex-1 py-10 sm:py-14">{children}</main>

        <footer className="border-t border-ink-200/80 py-8 text-center text-sm text-ink-700/70">
          <div className="mb-3 flex justify-center">
            <img
              src={withBase("/logo.png")}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-full border border-ink-200/80 bg-ink-900 object-cover opacity-90"
            />
          </div>
          <p>Quiet Notes · Markdown static blog for GitHub Pages</p>
        </footer>
      </div>
    </>
  );
}
