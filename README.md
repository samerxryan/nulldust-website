# NullDust — Official Landing Website

Marketing and download website for **NullDust** (*"Your PC, minus the mess."*), a fast, safe, and stylish desktop PC cleaner built with Rust, Tauri v2, React 19, and TypeScript.

## Tech Stack & Why

- **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** — Matches NullDust's own desktop frontend stack so components, typography (**Unbounded**, **Onest**, **JetBrains Mono**), and dark canvas surfaces (**Mist**, **Grid**, **Dots**, **Grain**) stay consistent and effortless to maintain.
- **Zero backend runtime required** — Compiles to a lightweight static `dist/` bundle ready for GitHub Pages, Cloudflare Pages, Vercel, or Netlify.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server on http://localhost:3000
npm run dev

# 3. Type-check and build production static bundle
npm run lint
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Editing Content & Plugging In Your Release URL

All editable site content lives in **one file**: [`src/config/siteConfig.ts`](src/config/siteConfig.ts).

### 1. Windows `.exe` Direct Download URL
Open `src/config/siteConfig.ts` and update `WINDOWS_INSTALLER_URL` at the top of the file with your GitHub Release asset URL:

```ts
export const WINDOWS_INSTALLER_URL =
  'https://github.com/samerxryan/NullDust/releases/download/0.2.0/NullDust_0.2.0_x64-setup.exe';
```

*(Alternatively, you can place the compiled `NullDust_0.2.0_x64-setup.exe` directly at `public/downloads/NullDust_0.2.0_x64-setup.exe` and keep the default `/downloads/NullDust_0.2.0_x64-setup.exe` path.)*

Every **Download NullDust setup for Windows** button across the Navbar, Hero, and Download sections reads from `WINDOWS_INSTALLER_URL` and triggers a direct `.exe` file download.

### 2. Version, Size & SHA-256 Checksum
Update `SITE_CONFIG.installer` in `src/config/siteConfig.ts`:
- `fileName` (`NullDust_0.2.0_x64-setup.exe`)
- `version` (`0.2.0`)
- `size` (`3.44 MB`)
- `sha256` (`4ABF6B8FEA21CE4FC84B57BD8ACE6885FF16DFCEB27E71FFD7E1117015DE3323`)
- `verifyCommand` (`Get-FileHash .\NullDust_0.2.0_x64-setup.exe -Algorithm SHA256`)

### 3. App Screenshots & Brand Assets
Update `SITE_CONFIG.app.logoSrc` and `SITE_CONFIG.screenshots` in `src/config/siteConfig.ts` if you add new captures to `public/assets/`.

### 4. Developer Bio, Photo & Links
Update `SITE_CONFIG.developer` and `SITE_CONFIG.app.githubRepoUrl` in `src/config/siteConfig.ts`:
- `name`: `Samer Nassib`
- `role`, `bio`, and `photoSrc`
- `links.github`, `links.linkedin`, and `links.email`

---

## Deploying

Run `npm run build` to generate the static `dist/` folder:

- **Vercel / Netlify / Cloudflare Pages**: Connect your repository, set the build command to `npm run build`, and set the output directory to `dist`.
- **GitHub Pages**: Deploy the `dist/` directory via `actions/upload-pages-artifact` and `actions/deploy-pages`.

## License

Project is currently **UNLICENSED** — All rights reserved.
