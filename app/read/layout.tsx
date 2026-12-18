import '../globals.css'
import { sitePath } from '@/lib/site'

export default function ShareLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="icon" type="image/svg+xml" href={sitePath('/favicon.svg')} /></head>
      <body>{children}<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "d1a4b8abbf004747b462ee57961716f2"}' /></body>
    </html>
  )
}
