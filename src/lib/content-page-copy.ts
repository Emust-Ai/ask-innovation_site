import { industries, type Industry } from './industries'
import { plans } from './pricing'
import { pricingFields, sectorFields, sectorKey } from './content-page-fields'
import { pageTextReader, type PageText } from './page-text'
import type { Locale } from './i18n'

export function editedIndustry(industry: Industry, locale: Locale, text?: PageText): Industry {
  const t = pageTextReader(sectorFields, locale, text)
  const key = (field: string) => t(sectorKey(industry.slug, field))
  return { ...industry, [locale]: { name: key('name'), teaser: key('teaser'), intro: key('intro'), dayToDay: key('dayToDay'), questions: [key('question_0'), key('question_1'), key('question_2')] } }
}

export const editedIndustries = (locale: Locale, text?: PageText) => industries.map(industry => editedIndustry(industry, locale, text))

export function editedPlans(locale: Locale, text?: PageText) {
  const t = pageTextReader(pricingFields, locale, text)
  return plans[locale].map((plan, index) => ({ ...plan,
    name: t(`plan_${index}_name`), price: t(`plan_${index}_price`), description: t(`plan_${index}_description`),
    features: t(`plan_${index}_features`).split(/\r?\n/).map(line => line.trim()).filter(Boolean),
  }))
}
