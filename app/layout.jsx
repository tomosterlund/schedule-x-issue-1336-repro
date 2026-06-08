import "./globals.css"

export const metadata = {
  title: "Schedule-X React 19 repro",
  description: "Minimal repro for schedule-x/schedule-x#1336",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
