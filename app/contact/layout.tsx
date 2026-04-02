import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Miami Stairs",
  description: "Get in touch with Miami Stairs for your custom stair design and installation needs. Request a quote or consultation today.",
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 