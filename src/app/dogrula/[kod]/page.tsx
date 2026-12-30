import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CertificatePage, certificateHeading } from '@/components/certificate/CertificatePage'
import { PageShell } from '@/components/shell/PageShell'
import { CERTIFICATES, certificateOf, certificateRoute, titleName } from '@/lib/certificates'
import { canonicalOf } from '@/lib/content/seo'

/**
 * `/dogrula/<code>/`: where the QR code on an AI-Powered certificate opens (`dogrula` is "verify").
 *
 * Reached from a certificate and from nowhere else. No page links to it, it is in no menu and not
 * in the sitemap, and it is `noindex`, the way `/transfer/` is. Only the codes in
 * `lib/certificates.ts` are prerendered, so any other code is the site's 404.
 */
export const dynamicParams = false

interface Params {
  kod: string
}

export function generateStaticParams(): Params[] {
  return CERTIFICATES.map(({ code }) => ({ kod: code }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const certificate = certificateOf((await params).kod)
  if (certificate === undefined) return {}
  return {
    title: `${certificate.name}, ${titleName(certificate.title)}`,
    description: `“${certificate.project}”, AI-Powered Programı bitirme projesi.`,
    alternates: canonicalOf(certificateRoute(certificate.code)),
    robots: { index: false, follow: true },
  }
}

export default async function CertificateRoute({ params }: { params: Promise<Params> }) {
  const certificate = certificateOf((await params).kod)
  if (certificate === undefined) notFound()
  const heading = certificateHeading(certificate)
  return (
    <PageShell trailLabel={heading} trailLeaf={heading} trailLeafLang="tr">
      <CertificatePage certificate={certificate} />
    </PageShell>
  )
}
