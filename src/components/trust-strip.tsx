import Image from 'next/image'
import type { Locale } from '@/lib/i18n'

const logos = [
  { name: 'Éoliberty', file: 'eoliberty', width: 361, height: 114 },
  { name: 'Borneco', file: 'borneco', width: 500, height: 121 },
  { name: 'WattzHub', file: 'wattzhub', width: 2824, height: 851 },
  { name: 'Continuous Net', file: 'continuousnet', width: 1000, height: 200 },
] as const

export function TrustStrip({ locale }: { locale: Locale }) {
  return <section className="trust-strip" aria-labelledby="trust-strip-title">
    <div className="wrap trust-strip-heading">
      <span className="eyebrow eyebrow-light"><span className="asterisk" aria-hidden="true">✳</span> {locale === 'fr' ? 'ASK / NOS CLIENTS' : 'ASK / CUSTOMERS'}</span>
      <h2 id="trust-strip-title">{locale === 'fr' ? 'Ils nous font confiance.' : 'Companies that trust us.'}</h2>
    </div>
    <div className="trust-strip-window">
      <div className="trust-strip-track">
        {[0, 1].map((copy) => <ul className="trust-strip-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {logos.map((logo) => <li key={logo.file} className={`trust-logo trust-logo-${logo.file}`}>
            <Image src={`/trust-logos/${logo.file}.${logo.file === 'continuousnet' ? 'svg' : 'png'}`} width={logo.width} height={logo.height} alt={copy === 0 ? logo.name : ''} sizes="(max-width: 640px) 45vw, 240px" />
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>
}
