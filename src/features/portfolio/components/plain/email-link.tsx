"use client"

import { decodeEmail } from "@/utils/string"

import { useIsClient } from "@/hooks/use-is-client"

/**
 * The address stays base64 in the served HTML and the href is only filled in
 * on the client, so scrapers reading the markup never see it in plaintext.
 */
export function EmailLink({
  emailB64,
  children,
}: {
  emailB64: string
  children: React.ReactNode
}) {
  const isClient = useIsClient()

  return (
    <a
      href={isClient ? `mailto:${decodeEmail(emailB64)}` : undefined}
      suppressHydrationWarning
    >
      {children}
    </a>
  )
}
