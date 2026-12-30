# Rise N’ Shine

A one-page React and TypeScript site for Rise N’ Shine Exterior Gutter & Window Cleaning LLC.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Deploy

1. Set the hosting project root to this directory if the repository contains other projects.
2. Install with `npm ci` and build with `npm run build`. Publish the generated `dist/` directory over HTTPS. The build uses relative asset URLs so it can also be hosted under a subdirectory.
3. Before launch, replace the placeholder email, confirm the phone number, and confirm permission to publish the logo and project photos listed in [ASSET-CREDITS.md](ASSET-CREDITS.md).
4. After launch, open the published site on a phone and check the four section links below, the gallery, and the call, text, and email links.

`npm run preview` serves the production build locally for review. No backend or environment secrets are required.

## Update the site

- Update the contact details, service area, and social link in `src/content/business.ts`. Replace the placeholder email before publishing. The contact section currently labels it as a placeholder in `src/components/Contact.tsx`.
- Edit the service descriptions in `src/content/services.ts`.
- Add approved JPEGs to `public/photos/` and entries with alt text and crop positions to `src/content/projects.ts`. The initial photos and logo come from the business’s Facebook page.

## Accessibility and licensing

- [Accessibility features and checks](ACCESSIBILITY.md)
- [Project rights and permissions](LICENSE.md)
- [Image and logo credits](ASSET-CREDITS.md)
- [Third-party runtime license notices](public/third-party-notices.txt), copied into the published build

## QR destinations

Use the final published site URL for general business cards. Add one of these fragments to link directly to a section.

| Fragment | Destination |
| --- | --- |
| `#where-we-serve` | Service area |
| `#services` | Services |
| `#showcase` | Project photos |
| `#contact` | Call, text, and email |
