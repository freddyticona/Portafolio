/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY: string
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  readonly VITE_FIREBASE_PROJECT_ID: string
  readonly VITE_FIREBASE_STORAGE_BUCKET: string
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string
  readonly VITE_FIREBASE_APP_ID: string
  readonly VITE_FIREBASE_MEASUREMENT_ID: string
  readonly VITE_GA_TRACKING_ID?: string
  readonly VITE_SENTRY_DSN?: string
  readonly VITE_WEB3FORMS_ACCESS_KEY: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_ENABLE_ADS?: string
  readonly VITE_ADSENSE_CLIENT_ID?: string
  readonly VITE_ADSENSE_ID?: string
  readonly DEV: boolean
  readonly MODE: string
  readonly BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/**
 * API global de los widgets oficiales de X / Twitter
 * (cargados por https://platform.twitter.com/widgets.js)
 */
interface Window {
  twttr?: {
    widgets?: {
      load: (el?: HTMLElement) => void
    }
  }
}
