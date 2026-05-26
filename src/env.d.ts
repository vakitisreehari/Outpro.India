// This file configures how TypeScript behaves in the editor
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_GA_ID?: string
      NEXT_PUBLIC_API_URL?: string
      NEXT_PUBLIC_APP_URL?: string
      NEXT_PUBLIC_EMAIL_FROM?: string
    }
  }
}

export {}
