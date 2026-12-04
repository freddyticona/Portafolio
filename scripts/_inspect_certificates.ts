import { certificates } from '../src/translations.ts'
console.log(JSON.stringify(certificates.map(c => ({title:c.titleEs, issuer:c.issuer, year:c.year, url:c.credentialUrl || null}))))
