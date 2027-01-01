import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core"
import { usersTable } from "./users"

export const profilesTable = pgTable("profiles", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.unique()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	bio: text(),
	avatarUrl: varchar("avatar_url", { length: 255 }),
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
})

export type Profile = typeof profilesTable.$inferSelect
export type NewProfile = typeof profilesTable.$inferInsert
