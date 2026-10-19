# ASK integration catalog

The product owner confirmed on 2026-10-19 that ASK can support all tools supported by n8n. This snapshot contains the factual connector names, aliases, categories, and logo URLs published at https://n8n.io/integrations/. It includes community connectors, core nodes, and separate triggers; the count is **connectors**, not unique applications. No third-party marketing descriptions are reproduced.

Refresh with `npm run sync:integrations`. The script validates the upstream payload before replacing the local catalog and featured metadata. Review the resulting diff before publishing. An optional local HTML filename can be passed for reproducible generation.

The homepage downloads this local snapshot as it approaches the viewport. Searches run entirely in the visitor's browser. Only the six displayed logos are requested from their original hosts; unavailable logos fall back to the integration icon. Names and logos belong to their respective owners. Actual connectivity depends on customer configuration, credentials, and connector requirements.
