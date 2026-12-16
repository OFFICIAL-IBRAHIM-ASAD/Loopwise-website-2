import "./globals.css";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
const d = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-d" });
const s = Instrument_Sans({ subsets: ["latin"], variable: "--f-s" });
export const metadata = { title: "Loopwise — Make every customer come back", description: "Digital loyalty cards, rewards and customer insights for businesses." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${d.variable} ${s.variable}`}><body className="font-sans">{children}</body></html>;
}
