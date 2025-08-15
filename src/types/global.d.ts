// กำหนด types เพิ่มเติมสำหรับโปรเจกต์

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string
      NEXTAUTH_SECRET: string
      NEXTAUTH_URL: string
      APP_NAME: string
      APP_VERSION: string
    }
  }
}

// Types for Prisma
export interface PrismaError extends Error {
  code?: string
  meta?: any
}

export {}
