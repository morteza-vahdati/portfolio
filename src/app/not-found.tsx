import { cookies, headers } from "next/headers"
import NetworkBackground from "@/components/ui/NetworkBackground"
import AmbientBlobs from "@/components/ui/AmbientBlobs"
import NotFoundContent from "@/components/layout/NotFoundContent"

export default async function NotFound() {
  const [requestHeaders, requestCookies] = await Promise.all([headers(), cookies()])
  const rawLocale =
    requestHeaders.get("x-locale") || requestCookies.get("locale")?.value || ""
  const locale = rawLocale === "fa" ? "fa" : "en"

  return (
    <>
      <NetworkBackground />
      <AmbientBlobs />

      <NotFoundContent locale={locale} />
    </>
  )
}
