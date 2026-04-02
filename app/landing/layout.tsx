import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Miami Stairs - Luxury Floating Staircases | Free Consultation",
  description: "Transform your home with custom floating staircases. Miami's premier staircase specialists. Free consultation + 10% off installation. Licensed & insured. 15+ years experience.",
  keywords: "floating staircases, custom stairs, Miami stairs, luxury staircases, staircase design, home renovation, modern stairs",
  openGraph: {
    title: "Miami Stairs - Luxury Floating Staircases | Free Consultation",
    description: "Transform your home with custom floating staircases. Miami's premier staircase specialists. Free consultation + 10% off installation.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Miami Stairs - Luxury Floating Staircases",
    description: "Transform your home with custom floating staircases. Free consultation + 10% off installation.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/landing",
  },
}

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}
