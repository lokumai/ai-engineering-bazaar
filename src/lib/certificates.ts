/**
 * The certificates of the AI-Powered Program that this site can confirm.
 *
 * A certificate is a PDF its owner keeps. Its QR code opens `/dogrula/<code>/`, and that page
 * exists only for a code written here, so the page being there is the confirmation: an unknown
 * code is the site's 404. No server, no lookup and nothing stored about the visitor (D88).
 *
 * This repository is public, so everything in this file is public too. It holds what the page
 * prints and nothing else: no address, no score, no reason for a decision, and no one who was
 * not awarded a certificate.
 *
 * Until the results are announced the list is invented people (`sample: true`). A sample page
 * says it is a sample and never says a certificate is valid.
 */

export type CertificateTitle = 'engineer' | 'professional'

export interface Certificate {
  /** `AIP-<year>-<six characters>`, as printed under the QR code. */
  code: string
  name: string
  title: CertificateTitle
  /** The graduation project, as its owner names it. */
  project: string
  /** The day it was issued, `YYYY-MM-DD`. */
  issued: string
  /** An invented person, there to show the page. */
  sample?: true
}

/** In the order a group of holders is listed on the page. */
export const CERTIFICATE_TITLES: readonly { id: CertificateTitle; name: string }[] = [
  { id: 'engineer', name: 'AI-Powered Engineer' },
  { id: 'professional', name: 'AI-Powered Professional' },
]

export const CERTIFICATES: readonly Certificate[] = [
  { code: 'AIP-2026-7K3M9Q', name: 'Deniz Örnek', title: 'engineer', project: 'Depo Asistanı', issued: '2026-12-30', sample: true },
  { code: 'AIP-2026-H4WT8R', name: 'Işıl Örnekoğlu', title: 'professional', project: 'Oryantasyon Üreteci', issued: '2026-12-30', sample: true },
  { code: 'AIP-2026-P6XN2V', name: 'Kaya Örneksoy', title: 'engineer', project: 'Log Bekçisi', issued: '2026-12-30', sample: true },
  { code: 'AIP-2026-C9RJ5D', name: 'Derya Örnekli', title: 'engineer', project: 'Fatura Eşleştirici', issued: '2026-12-30', sample: true },
  { code: 'AIP-2026-W3FB7Y', name: 'Güneş Örnekçi', title: 'professional', project: 'Toplantı Özetleyici', issued: '2026-12-30', sample: true },
]

export function certificateOf(code: string): Certificate | undefined {
  return CERTIFICATES.find((one) => one.code === code)
}

export function certificateRoute(code: string): string {
  return `/dogrula/${code}/`
}

export function titleName(title: CertificateTitle): string {
  return CERTIFICATE_TITLES.find((one) => one.id === title)!.name
}

/** The year in the code, which is the programme's year and not always the year of issue. */
export function programmeYear(certificate: Certificate): string {
  return certificate.code.split('-')[1]
}

/** `2026-12-30` as `30 Aralık 2026`: a day and not a moment, so it is read in UTC and never shifts. */
export function issuedOn(certificate: Certificate): string {
  const format = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  return format.format(new Date(`${certificate.issued}T00:00:00Z`))
}

export interface HolderGroup {
  title: CertificateTitle
  name: string
  holders: { name: string; project: string; current: boolean }[]
}

/**
 * Everyone who finished the programme the same year as `certificate`, by title and then by name.
 * The other holders' codes stay out on purpose: a code is on its owner's certificate and is theirs
 * to share, so one page never leads to another person's.
 */
export function holdersBeside(certificate: Certificate, all: readonly Certificate[] = CERTIFICATES): HolderGroup[] {
  const year = programmeYear(certificate)
  return CERTIFICATE_TITLES.map(({ id, name }) => ({
    title: id,
    name,
    holders: all
      .filter((one) => one.title === id && programmeYear(one) === year)
      .sort((a, b) => a.name.localeCompare(b.name, 'tr'))
      .map((one) => ({ name: one.name, project: one.project, current: one.code === certificate.code })),
  })).filter((group) => group.holders.length > 0)
}
