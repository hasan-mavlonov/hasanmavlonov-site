"use client"

import { useTheme } from "next-themes"

import { META_THEME_COLORS } from "@/config/site"
import { useMetaColor } from "@/hooks/use-meta-color"

export function PlainThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme()
  const { setMetaColor } = useMetaColor()

  const switchTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark"

    // Falling back to "system" keeps following the OS once the two agree again.
    setTheme(next === systemTheme ? "system" : next)
    setMetaColor(META_THEME_COLORS[next])
  }

  return (
    <button
      className="plain-theme-toggle"
      type="button"
      aria-label="Switch between light and dark background"
      onClick={switchTheme}
    />
  )
}
