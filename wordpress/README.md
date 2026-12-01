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

Phase 16 will connect React to these collections. Form submission and inquiry management are later phases.
