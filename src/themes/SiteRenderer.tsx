import type { SiteContent } from "@/lib/site-content"
import { getTheme } from "./index"

export default function SiteRenderer({ theme, content }: { theme: string; content: SiteContent }) {
  const Theme = getTheme(theme).component
  return <Theme content={content} />
}
