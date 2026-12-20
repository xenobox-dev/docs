# XenoBox docs

The source of docs.xenobox.dev, published with Mintlify. English is the default and Korean is supported. Every English page is
an `.mdx` file at the path it is served from (`guides/compare.mdx` is `/guides/compare`), and its Korean page is under `ko/`
(`ko/guides/compare.mdx` is `/ko/guides/compare`). Languages, tabs, groups, icons and redirects for old addresses are in `docs.json`.

Preview locally:

```
npx mint dev
```

Check before pushing:

```
npx mint validate
npx mint broken-links
```
