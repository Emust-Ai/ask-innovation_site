// Public-facing names only. Infrastructure and vendor URLs stay out of the UI.
export const askIntegrations = [
  { name: 'Slack', slug: 'slack', category: 'Communication' },
  { name: 'Gmail', slug: 'gmail', category: 'Email' },
  { name: 'Notion', slug: 'notion', category: 'Workspace' },
  { name: 'HubSpot', slug: 'hubspot', category: 'CRM' },
  { name: 'Google Sheets', slug: 'google-sheets', category: 'Data' },
  { name: 'Airtable', slug: 'airtable', category: 'Data' },
  { name: 'Google Calendar', slug: 'google-calendar', category: 'Calendar' },
  { name: 'Microsoft Outlook', slug: 'microsoft-outlook', category: 'Email' },
  { name: 'Pipedrive', slug: 'pipedrive', category: 'CRM' },
  { name: 'Trello', slug: 'trello', category: 'Productivity' },
  { name: 'Discord', slug: 'discord', category: 'Communication' },
  { name: 'GitHub', slug: 'github', category: 'Development' },
] as const
