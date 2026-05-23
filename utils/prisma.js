import { PrismaClient } from '@prisma/client'

let prisma = global.prisma

if (!prisma) {
  try {
    prisma = new PrismaClient()
  } catch (e) {
    prisma = null
  }
  if (process.env.NODE_ENV !== 'production') global.prisma = prisma
}

export default prisma
