# Digivora WordPress CMS

Phase 15 establishes an editorial backend for the React site using native WordPress post types, editors, and REST metadata. The bundled plugin supplies the fields directly, so installing Advanced Custom Fields is optional for future work.

## Install on Local

1. Start `digivora-cms` in Local.
2. Copy the entire `wordpress/digivora-cms` directory to the site's `app/public/wp-content/plugins/` directory.
3. Activate **Digivora CMS** in WP Admin under Plugins or run `wp plugin activate digivora-cms` in the Local site shell.
4. If the installation still has the untouched **Hello world!** post and **Sample Page**, review them in WP Admin and move them to **Draft**. Keep any independently authored or edited content.

## Import existing site content

From the repository root, generate the seed to a temporary location using Node with built-in TypeScript stripping. In PowerShell:

```powershell
$seed = Join-Path $env:TEMP 'digivora-content.json'
node wordpress/seed-content.mjs $seed
```

From the **Local site shell**, run the following commands, replacing the seed path with the generated file location. Run the preview before the import.

```text
wp eval-file "C:/it-agency-website/wordpress/import-content.php" "C:/path/to/digivora-content.json" dry-run
wp eval-file "C:/it-agency-website/wordpress/import-content.php" "C:/path/to/digivora-content.json"
```

The seed contains the six services, three pricing packages, and six general FAQs from `src/data/`. Matching post types and slugs are skipped on reruns so existing entries, drafts, and edits are preserved. Blog and portfolio content are added only when genuine material is available.

## Content and REST contract

The Local REST base is `http://digivora-cms.local/wp-json/wp/v2`. Public collections contain published records. WordPress manages title, slug, excerpt, body, categories on blog posts, and publication status.

| CMS area | Collection | Fields and ordering |
|---|---|---|
| Services | `/services` | Overview in `content`, summary in `excerpt`, and `meta.icon`, `category`, `deliverables`, `benefits`, `process`, `faqs` |
| Pricing Packages | `/pricing-packages` | Description in `excerpt` and `meta.price`, `billingCycle`, `features`, `isPopular`, `ctaLabel`, `ctaHref` |
| FAQs | `/faqs` | Question in `title`, answer in `content`, and optional `meta.category` |
| Posts | `/posts` | Standard WordPress blog fields and `meta.readingTime` in minutes. A value of zero leaves the reading time unspecified. |
| Projects | Admin only | Internal portfolio editor for when real project content is available. |

Services, pricing packages, and FAQs support `?orderby=menu_order&order=asc` for the curated sequence and `?slug=<slug>` for lookup. Array metadata is returned as JSON arrays. The editor takes one item per line for plain lists and JSON arrays for service process steps and service FAQs.

## React integration

Copy `.env.example` to `.env.local` and start Vite with `npm.cmd run dev`. Set `WP_DEV_ORIGIN` to the origin shown by Local. The Vite development proxy serves public reads through `/cms-api` on the frontend origin. Restart Vite after changing environment values.

WordPress is authoritative for services, pricing, FAQs and posts. Public collections are paginated and exclude drafts and password-protected content. A successful empty collection stays empty. On a failed read, React offers a retry and can show the last verified response from the current page session. Active collections refresh when the browser reconnects. It keeps no persistent catalogue or bundled record fallback. Blank or unavailable optional site settings use the existing site defaults.

### Editing content

- Use **Services**, **Pricing Packages**, **FAQs**, and **Posts** in WordPress admin. Use **Order** for curated service, pricing, and FAQ positions. Publishing or updating makes the change visible on the next frontend reload. Drafting or deleting removes the entry on the next successful reload.
- Use **Settings → General → Digivora website** for the public contact email, site description, primary navigation labels, hero buttons, header button, and homepage CTA. Leave a field blank to use the existing defaults. Button destinations are existing React paths with optional query strings and fragments. Brand identity and social links live in the React configuration.
- Use headings, paragraphs, lists, quotes, code, links and figures for blog content. The React article renderer constructs elements from an allowlist and filters link and image URLs. Shortcodes, forms, scripts, and third-party embeds are outside that supported format.
- The plugin exposes optional public settings through `GET /wp-json/digivora/v1/site`. WordPress core settings and editing still require WordPress permissions.

### Production

Set `VITE_WP_API_URL` at build time to a same-origin path such as `/cms-api` or an HTTPS REST root such as `https://cms.digivora.com/wp-json`. The client appends `/wp/v2/…`, `/digivora/v1/site`, or `/digivora/v1/inquiries`. Allow the SPA fallback for React routes. Keep API requests outside that fallback and return the WordPress JSON and status codes.

For a same-origin reverse proxy, forward GET requests for the four public collections and public settings, plus POST for the exact submission route documented below. Forward approved read query parameters and pagination headers. Strip request cookies, authentication and method-override headers, and upstream `Set-Cookie` responses. For a cross-origin REST root, allow anonymous reads and inquiry submission from the deployed frontend origin and expose `X-WP-TotalPages` and `X-WP-Total` to the browser. Use HTTPS for WordPress and published media, and configure cache revalidation so refreshes show updates and removals. Vite development proxy rules are local to the development server.

Keep credentials, administrative REST calls and application passwords out of frontend environment variables. Portfolio is managed in WordPress admin only.

## Inquiry submissions

Update the entire installed Digivora CMS plugin directory with the repository version. The private inquiry post type uses the existing WordPress database. The Local Vite proxy uses the existing `.env.local` settings.

| Entry point | Method and path |
|---|---|
| React through Vite | `POST /cms-api/digivora/v1/inquiries` |
| WordPress | `POST /wp-json/digivora/v1/inquiries` |

Send a JSON object with an `Idempotency-Key` header containing a random UUID v4. All kinds accept `name`, `email`, optional `phone` and `company`, and literal `consent: true`. The optional `website` honeypot must be empty when supplied.

| Kind | Additional fields |
|---|---|
| `contact` | `message`, optional `service` slug |
| `quotation` | `services` slug array, `description`, `timeline`, optional `package` slug and `budget` |
| `consultation` | `date` (YYYY-MM-DD), `time` (HH:mm), `timezone` (IANA identifier), `topic`, optional `service` slug |

A stored inquiry returns HTTP 201 and a JSON object containing `reference`. Retrying the same payload and key returns HTTP 200 and the existing reference. Reusing the key with changed details returns 409. Validation errors return 422 with the affected field in `data.field`. The API uses 400 for invalid envelopes, 413 for oversized bodies, 415 for unsupported media, 429 with `Retry-After` for rate limits, and 503 for temporary storage failures. React keeps the key in memory for retries of the same details while the form is open. Consultation records a preferred time for staff follow-up.

### WordPress admin and data retention

Open **Inquiries** with an account that has `manage_options`. Search by reference, name, email or submitted text. Filter by type and workflow status. Sort by reference, type, status or submission date. Open a reference to view the submitted fields, consent and timestamp. Update the status or private notes with **Save inquiry**. The statuses are New, Contacted, In Progress and Closed.

Set a retention period for closed inquiries and their backups before production use. Review Closed inquiries periodically and use the list’s **Trash** action. Use **Delete Permanently** from Trash for an approved deletion request. Permanent deletion removes the submitted details, notes and retry marker. Close out copies in authorized exports and let backups expire under the chosen retention schedule.

### Security and production configuration

- The anonymous route accepts bounded JSON with an allowlisted schema, published CMS references and a future consultation time. The WordPress inquiry type has no public read or write routes. Admin changes use WordPress capabilities and nonces. Submitted text is sanitized and escaped in the dashboard.
- WordPress enforces a 32 KiB body limit, an empty honeypot and 12 attempts per transport IP per 10-minute window. Repeat requests for saved keys can reuse the stored receipt. MySQL advisory locks serialize writes for the same key and rate bucket. Use a database connection that supports `GET_LOCK` and retains it through the write.
- Forward the exact submission POST without query parameters. Enforce a body limit at the proxy as well, disable request and response body logging and WordPress query logging, and bypass caching on the submission route. For cross-origin access, include `Idempotency-Key` and `Content-Type` in preflight and expose `Retry-After`. Behind a reverse proxy, configure the web server to populate `REMOTE_ADDR` from trusted proxy infrastructure. The application ignores client-supplied IP headers.
- Notifications are optional. Define `DIGIVORA_INQUIRY_NOTIFY` as `true` in the WordPress configuration to send a reference-only alert via `wp_mail` to the configured WordPress Administration Email Address. Verify delivery on the chosen host before relying on it. Stored inquiry receipts report persistence independently of email delivery.
