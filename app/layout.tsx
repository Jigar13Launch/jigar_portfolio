import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Jigar Kalariya | Angular & Full-Stack Developer",
  description: "Portfolio of Jigar Kalariya — Angular Developer working with TypeScript, Node.js, MongoDB, AWS, DevOps and cloud security.",
  openGraph: { title: "Jigar Kalariya | Developer Portfolio", description: "Angular, full-stack development, AWS and cloud security.", type: "website" },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
