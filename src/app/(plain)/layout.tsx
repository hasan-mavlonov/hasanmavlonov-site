import { PlainThemeToggle } from "@/features/portfolio/components/plain/theme-toggle"

export default function PlainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PlainThemeToggle />
      <main className="plain">{children}</main>
    </>
  )
}
