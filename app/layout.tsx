import type { Metadata } from "next";
import { origin } from "./studio";
import "./globals.css";

const title = "Тату-студия в Благовещенске — BLAGA TATTOO";
const description = "Татуировки по индивидуальным эскизам, мини-тату, коррекция и перекрытие в Благовещенске. Студия на Горького, 72. Обсудите идею и стоимость с мастером.";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, locale: "ru_RU", type: "website",
    url: "/", images: ["/photos/session.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="ru"><body>{children}</body></html>;
}
