import type { PrismaConfig } from 'prisma'

export default {
  earlyAccess: true,
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.MONGODB_URI ?? '',
  },
} satisfies PrismaConfig
