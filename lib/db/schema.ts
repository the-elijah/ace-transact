import { pgTable, text, timestamp, boolean, integer, numeric, primaryKey } from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- Ace Transact app tables -----------------------------------------------

export const userRole = pgTable('userRole', {
  id: text('id').primaryKey(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  role: text('role').notNull(), // 'user', 'business_admin', 'super_admin'
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const kycRecord = pgTable('kycRecord', {
  id: text('id').primaryKey(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  status: text('status').notNull().default('pending'), // 'pending', 'approved', 'rejected'
  firstName: text('firstName'),
  lastName: text('lastName'),
  dateOfBirth: text('dateOfBirth'),
  nationality: text('nationality'),
  idType: text('idType'),
  idNumber: text('idNumber'),
  idDocumentUrl: text('idDocumentUrl'),
  proofOfAddressUrl: text('proofOfAddressUrl'),
  verifiedAt: timestamp('verifiedAt'),
  rejectionReason: text('rejectionReason'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const wallet = pgTable('wallet', {
  id: text('id').primaryKey(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  address: text('address').notNull().unique(),
  chainId: integer('chainId').notNull(),
  balance: text('balance').notNull().default('0'),
  tokenSymbol: text('tokenSymbol').notNull().default('ETH'),
  lastUpdatedAt: timestamp('lastUpdatedAt').notNull().defaultNow(),
})

export const p2pTrade = pgTable('p2pTrade', {
  id: text('id').primaryKey(),
  initiatorId: text('initiatorId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  responderId: text('responderId').references(() => user.id, { onDelete: 'set null' }),
  initiatorWalletId: text('initiatorWalletId')
    .notNull()
    .references(() => wallet.id, { onDelete: 'cascade' }),
  responderWalletId: text('responderWalletId').references(() => wallet.id, { onDelete: 'set null' }),
  initiatorAmount: text('initiatorAmount').notNull(),
  initiatorToken: text('initiatorToken').notNull(),
  responderAmount: text('responderAmount').notNull(),
  responderToken: text('responderToken').notNull(),
  status: text('status').notNull().default('pending'), // 'pending', 'accepted', 'fulfilled', 'completed', 'cancelled', 'disputed'
  escrowAddress: text('escrowAddress'),
  initiatorFulfilledAt: timestamp('initiatorFulfilledAt'),
  responderFulfilledAt: timestamp('responderFulfilledAt'),
  completedAt: timestamp('completedAt'),
  cancelledAt: timestamp('cancelledAt'),
  cancellationReason: text('cancellationReason'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const dispute = pgTable('dispute', {
  id: text('id').primaryKey(),
  tradeId: text('tradeId')
    .notNull()
    .references(() => p2pTrade.id, { onDelete: 'cascade' }),
  reportedByUserId: text('reportedByUserId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  status: text('status').notNull().default('open'), // 'open', 'investigating', 'resolved', 'closed'
  reason: text('reason').notNull(),
  description: text('description'),
  evidenceUrls: text('evidenceUrls').array(),
  resolution: text('resolution'),
  resolutionAmount: text('resolutionAmount'),
  resolutionRecipientId: text('resolutionRecipientId'),
  assignedToAdminId: text('assignedToAdminId').references(() => user.id, { onDelete: 'set null' }),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const auditLog = pgTable('auditLog', {
  id: text('id').primaryKey(),
  userId: text('userId').references(() => user.id, { onDelete: 'set null' }),
  adminId: text('adminId').references(() => user.id, { onDelete: 'set null' }),
  action: text('action').notNull(),
  resource: text('resource').notNull(),
  resourceId: text('resourceId').notNull(),
  changes: text('changes'),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const feeConfiguration = pgTable('feeConfiguration', {
  id: text('id').primaryKey(),
  chainId: integer('chainId').notNull(),
  tokenSymbol: text('tokenSymbol').notNull(),
  tradeFeePercentage: numeric('tradeFeePercentage').notNull().default('0.5'),
  minimumFeeAmount: text('minimumFeeAmount').notNull().default('0'),
  maxFeePercentage: numeric('maxFeePercentage').notNull().default('2.0'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const adminNotification = pgTable('adminNotification', {
  id: text('id').primaryKey(),
  adminId: text('adminId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  message: text('message').notNull(),
  resourceType: text('resourceType'),
  resourceId: text('resourceId'),
  isRead: boolean('isRead').notNull().default(false),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})
