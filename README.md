# E-Dealer Hybrid CMS, phase 2 prototype

Run: Node.js 20+, `npm install`, `npm run dev`, then open `/admin`.

Separate brand workspaces: `/admin/citroen` and `/admin/peugeot`. Each includes dashboard, dealers, campaigns, permissions and a clickable visual editor.

**Demo limitations:** data is in memory, not persistent. Role selection is simulated, not authentication. Publishing is not implemented. The public starter pages do not reflect editor changes. Do not deploy as production.

Next: install Payload CMS with PostgreSQL; implement Brand, Dealer, Membership, Component, ContentOverride, Campaign, CampaignAssignment and AuditLog; backend-enforce brand/dealer scope; integrate public pages with CMS drafts/published versions and media storage.
