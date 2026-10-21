// Additive SQLite schema for localized homepage text and its save history.
export const homepageSchema = [
  "CREATE TABLE IF NOT EXISTS `homepage` (\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`updated_at` text,\n\t`created_at` text\n)",
  "CREATE TABLE IF NOT EXISTS \"homepage_locales\" (\"id\" integer PRIMARY KEY NOT NULL, \"texts\" text, \"_locale\" text NOT NULL, \"_parent_id\" integer NOT NULL, FOREIGN KEY (\"_parent_id\") REFERENCES \"homepage\"(\"id\") ON UPDATE no action ON DELETE cascade)",
  "CREATE TABLE IF NOT EXISTS `_homepage_v` (\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`version_updated_at` text,\n\t`version_created_at` text,\n\t`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,\n\t`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL\n)",
  "CREATE TABLE IF NOT EXISTS \"_homepage_v_locales\" (\"id\" integer PRIMARY KEY NOT NULL, \"version_texts\" text, \"_locale\" text NOT NULL, \"_parent_id\" integer NOT NULL, FOREIGN KEY (\"_parent_id\") REFERENCES \"_homepage_v\"(\"id\") ON UPDATE no action ON DELETE cascade)",
  "CREATE INDEX IF NOT EXISTS `_homepage_v_created_at_idx` ON `_homepage_v` (`created_at`)",
  "CREATE UNIQUE INDEX IF NOT EXISTS `_homepage_v_locales_locale_parent_id_unique` ON `_homepage_v_locales` (`_locale`,`_parent_id`)",
  "CREATE INDEX IF NOT EXISTS `_homepage_v_updated_at_idx` ON `_homepage_v` (`updated_at`)",
  "CREATE UNIQUE INDEX IF NOT EXISTS `homepage_locales_locale_parent_id_unique` ON `homepage_locales` (`_locale`,`_parent_id`)"
] as const
