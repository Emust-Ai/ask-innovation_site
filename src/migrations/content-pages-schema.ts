import { contentPageDefinitions } from '../lib/content-page-fields'

// Fixed identifiers from our page definitions; no user-supplied SQL names.
export const contentPagesSchema = Object.values(contentPageDefinitions).flatMap(({ dbName: name }) => [
  `CREATE TABLE IF NOT EXISTS "${name}" (id integer PRIMARY KEY NOT NULL, updated_at text, created_at text)`,
  `CREATE TABLE IF NOT EXISTS "${name}_locales" (id integer PRIMARY KEY NOT NULL, texts text, _locale text NOT NULL, _parent_id integer NOT NULL, FOREIGN KEY (_parent_id) REFERENCES "${name}"(id) ON DELETE cascade)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "${name}_locales_locale_parent_id_unique" ON "${name}_locales" (_locale, _parent_id)`,
  `CREATE TABLE IF NOT EXISTS "_${name}_v" (id integer PRIMARY KEY NOT NULL, version_updated_at text, version_created_at text, created_at text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL, updated_at text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS "_${name}_v_locales" (id integer PRIMARY KEY NOT NULL, version_texts text, _locale text NOT NULL, _parent_id integer NOT NULL, FOREIGN KEY (_parent_id) REFERENCES "_${name}_v"(id) ON DELETE cascade)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "_${name}_v_locales_locale_parent_id_unique" ON "_${name}_v_locales" (_locale, _parent_id)`,
  `CREATE INDEX IF NOT EXISTS "_${name}_v_created_at_idx" ON "_${name}_v" (created_at)`,
  `CREATE INDEX IF NOT EXISTS "_${name}_v_updated_at_idx" ON "_${name}_v" (updated_at)`,
])
