# XenoBox docs

The source of docs.xenobox.dev, published with Mintlify. The docs are in English only. Every page is
an `.mdx` file at the path it is served from (`guides/ways-to-get-a-mac.mdx` is `/guides/ways-to-get-a-mac`). Tabs, groups, icons and redirects for old addresses are in `docs.json`.

Preview locally:

```
npx mint dev
```

Check before pushing:

```
npx mint validate
npx mint broken-links
```
