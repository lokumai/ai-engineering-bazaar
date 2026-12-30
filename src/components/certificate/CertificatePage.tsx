import Link from 'next/link'
import { CERTIFICATES, type Certificate, holdersBeside, issuedOn, programmeYear, titleName } from '@/lib/certificates'
import { homeRoute } from '@/lib/content/languages'
import { href } from '@/lib/url'

/** The page's name for itself, which its trail repeats (`navigation.spec.ts`). */
export function certificateHeading({ name }: Certificate): string {
  return `Tebrikler, ${name}`
}

/**
 * What a certificate's QR code opens: the confirmation, the congratulation, and the people who
 * finished the programme the same year.
 *
 * The reader has just looked at the certificate, so the page starts from what is printed on it: the
 * doorway with the robot in its graduation cap, the title, the name and the code. The confirmation
 * is the first line, because the other reader is someone checking the certificate for its owner.
 *
 * Turkish first, as on the certificate, with the two sentences that person needs repeated in
 * English. The page's furniture stays English like every other page's (D113), so the Turkish and
 * the English each say their own language here.
 */
export function CertificatePage({ certificate, all = CERTIFICATES }: { certificate: Certificate; all?: readonly Certificate[] }) {
  const { project, code, sample } = certificate
  const title = titleName(certificate.title)

  return (
    <article lang="tr">
      <div className="bz-cert-head">
        <Doorway />

        <div className="bz-cert-words">
          {sample ? (
            <p className="bz-cert-status">
              Örnek sayfa: bu kişi ve bu sertifika gerçek değil.{' '}
              <span lang="en">A sample page: this person and this certificate are not real.</span>
            </p>
          ) : (
            <p className="bz-cert-status">
              <span className="bz-tick" aria-hidden="true">
                <svg viewBox="0 0 17 17">
                  <path d="M4 9l3.2 3.2L13 5.8" />
                </svg>
              </span>
              <b>Bu sertifika geçerlidir.</b> <span lang="en">This certificate is valid.</span>
            </p>
          )}

          <h1 className="bz-display">{certificateHeading(certificate)}</h1>

          <p className="bz-cert-line">
            “{project}” adlı bitirme projesiyle <b>{title}</b> unvanını aldı.
          </p>
          <p className="bz-cert-line-en" lang="en">
            Earned the title {title} with the graduation project <span lang="tr">“{project}”</span>.
          </p>

          <dl className="bz-defs">
            <dt>Veriliş tarihi</dt>
            <dd>{issuedOn(certificate)}</dd>
            <dt>Sertifika kodu</dt>
            <dd>{code}</dd>
          </dl>
        </div>
      </div>

      <h2 className="bz-section">Programı bitirenler</h2>
      <p className="bz-cert-intro">
        AI-Powered Programı’nı {programmeYear(certificate)} döneminde kendi projesini yaparak bitiren herkesi kutluyoruz.
      </p>

      <div className="bz-cert-groups">
        {holdersBeside(certificate, all).map((group) => (
          <section key={group.title} className="bz-cert-group" aria-labelledby={`cert-${group.title}`}>
            <h3 id={`cert-${group.title}`}>{group.name}</h3>
            <ul role="list">
              {group.holders.map((holder) => (
                <li key={`${holder.name} ${holder.project}`} data-current={holder.current || undefined}>
                  <span className="bz-cert-holder">{holder.name}</span>
                  <span className="bz-cert-project">{holder.project}</span>
                  {holder.current && <span className="bz-tag">Bu sertifika</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="bz-cert-course">
        Programda okunan kurs herkese açık ve ücretsiz:{' '}
        <Link className="bz-link" href={homeRoute('tr')}>
          AI Engineering Bazaar
        </Link>
      </p>
    </article>
  )
}

/** The certificate's own doorway, in the site's tokens. The robot stands on cream in both themes, as it does on paper. */
function Doorway() {
  return (
    <div className="bz-cert-door" aria-hidden="true">
      <svg viewBox="0 0 100 130">
        <path className="edge" d="M1 129V67C1 43 27 32 50 2 73 32 99 43 99 67V129Z" />
        <path className="room" d="M5 125V68C5 47 29 36 50 9 71 36 95 47 95 68V125Z" />
      </svg>
      <img src={href('/certificates/robot.png')} alt="" width={256} height={256} decoding="async" />
    </div>
  )
}
