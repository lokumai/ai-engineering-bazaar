import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { generateMetadata, generateStaticParams } from '@/app/dogrula/[kod]/page'
import { CertificatePage } from '@/components/certificate/CertificatePage'
import { CERTIFICATES, type Certificate, certificateRoute, holdersBeside, issuedOn } from '@/lib/certificates'
import { indexablePages } from '@/lib/content/seo'

/**
 * The certificate pages. The list is data somebody edits by hand, in a public repository, and a
 * mistake in it is a person's name spelled on the open web, so the rules on the list come first.
 * The rest runs on invented people.
 */

const person = (over: Partial<Certificate>): Certificate => ({
  code: 'AIP-2026-222222', name: 'Ada', title: 'engineer', project: 'Bir', issued: '2026-12-30', ...over,
})
const ada = person({})
const bora = person({ code: 'AIP-2026-333333', name: 'Bora', title: 'professional', project: 'İki' })
const cem = person({ code: 'AIP-2026-444444', name: 'Çem', project: 'Üç' })
const older = person({ code: 'AIP-2025-555555', name: 'Eski', project: 'Dört' })
const all = [cem, bora, older, ada]
const html = (certificate: Certificate) => renderToStaticMarkup(<CertificatePage certificate={certificate} all={all} />)

describe('the list of certificates', () => {
  it('gives every certificate a code of its own, in the form the certificate prints', () => {
    // No 0, O, 1, I or L: a code is also read aloud and typed from paper.
    for (const { code } of CERTIFICATES) expect(code).toMatch(/^AIP-\d{4}-[2-9A-HJKMNP-Z]{6}$/)
    expect(new Set(CERTIFICATES.map((one) => one.code)).size).toBe(CERTIFICATES.length)
  })

  it('names a person, a project and a real day on every one', () => {
    for (const one of CERTIFICATES) {
      expect(one.name.trim(), one.code).toBe(one.name)
      expect(one.name, one.code).not.toBe('')
      expect(one.project.trim(), one.code).not.toBe('')
      expect(new Date(`${one.issued}T00:00:00Z`).toISOString().slice(0, 10), one.code).toBe(one.issued)
    }
  })

  it('never holds invented people beside real ones', () => {
    expect(new Set(CERTIFICATES.map((one) => one.sample === true)).size).toBe(1)
  })
})

describe('the page of a certificate', () => {
  it('exists for every code in the list and is kept out of search', async () => {
    expect(generateStaticParams().map((one) => one.kod)).toEqual(CERTIFICATES.map((one) => one.code))
    const listed = new Set(indexablePages().map((page) => page.route))
    for (const { code } of CERTIFICATES) {
      expect(await generateMetadata({ params: Promise.resolve({ kod: code }) })).toMatchObject({ robots: { index: false } })
      expect(listed.has(certificateRoute(code)), code).toBe(false)
    }
  })

  it('confirms a real certificate, and never a sample one', () => {
    expect(html(ada)).toContain('Bu sertifika geçerlidir')
    expect(html(ada)).toContain(ada.code)
    const sample = html({ ...ada, sample: true })
    expect(sample).not.toContain('geçerlidir')
    expect(sample).not.toContain('is valid')
    expect(sample).toContain('gerçek değil')
  })

  it("prints nobody else's code", () => {
    for (const one of all) {
      for (const other of all) if (other !== one) expect(html(one)).not.toContain(other.code)
    }
  })

  it('lists the holders of the same year by title, in Turkish order, and marks the one it is about', () => {
    expect(holdersBeside(ada, all).map((group) => [group.title, group.holders.map((one) => one.name)])).toEqual([
      ['engineer', ['Ada', 'Çem']],
      ['professional', ['Bora']],
    ])
    expect(holdersBeside(ada, all).flatMap((group) => group.holders).filter((one) => one.current).map((one) => one.name)).toEqual(['Ada'])
  })

  it('writes the day of issue without shifting it to another one', () => {
    expect(issuedOn(person({ issued: '2027-01-01' }))).toBe('1 Ocak 2027')
  })
})
