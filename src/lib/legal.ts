export const legalDetails = {
  entityName: process.env.LEGAL_ENTITY_NAME || '',
  legalForm: process.env.LEGAL_FORM || '',
  shareCapital: process.env.LEGAL_SHARE_CAPITAL || '',
  registeredAddress: process.env.LEGAL_REGISTERED_ADDRESS || '',
  siren: process.env.LEGAL_SIREN || '',
  rcs: process.env.LEGAL_RCS || '',
  vat: process.env.LEGAL_VAT || '',
  publicationDirector: process.env.LEGAL_PUBLICATION_DIRECTOR || '',
  phone: process.env.LEGAL_PHONE || '',
  hostName: process.env.LEGAL_HOST_NAME || '',
  hostAddress: process.env.LEGAL_HOST_ADDRESS || '',
  hostPhone: process.env.LEGAL_HOST_PHONE || '',
  contactRetention: process.env.LEGAL_CONTACT_RETENTION || '',
  privacyEmail: process.env.LEGAL_PRIVACY_EMAIL || 'front@ask-innovation.com',
  contactEmail: process.env.LEGAL_CONTACT_EMAIL || 'front@ask-innovation.com',
  consumerMediator: process.env.LEGAL_CONSUMER_MEDIATOR || '',
  reviewed: process.env.LEGAL_PAGES_APPROVED === 'true',
}

export const legalIncomplete = !legalDetails.reviewed || !legalDetails.entityName || !legalDetails.legalForm || !legalDetails.shareCapital || !legalDetails.registeredAddress || !legalDetails.siren || !legalDetails.rcs || !legalDetails.vat || !legalDetails.publicationDirector || !legalDetails.phone || !legalDetails.hostName || !legalDetails.hostAddress || !legalDetails.hostPhone || !legalDetails.contactRetention || !legalDetails.consumerMediator
