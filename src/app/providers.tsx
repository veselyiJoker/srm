"use client"

import { ThemeProvider } from "next-themes"
import type { ReactNode } from "react"

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"              // toggles Tailwind's `dark` class
      defaultTheme="system"          // use system preference initially
      enableSystem                   // allow OS-level dark mode
    >
      {children}
    </ThemeProvider>
  )
}
