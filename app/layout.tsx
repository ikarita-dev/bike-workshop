// The frame of each page: the name of the workshop and the menu.
import type { ReactNode } from "react";
import "./style.css";

export const metadata = { title: "Bike workshop", icons: "/logo.svg" };

// Each page asks the database when a person opens it, never when the app is built.
export const dynamic = "force-dynamic";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav><a href="/">Today</a> <a href="/repairs">Repairs</a> <a href="/bikes">Bikes</a> <a href="/customers">Customers</a></nav>
        {children}
      </body>
    </html>
  );
}
