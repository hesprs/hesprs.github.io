# HESPERI

This project is a turborepo of a personal portfolio, with VitePress frontend hosted on GitHub pages and Cloudflare Workers backend.

- Packages: `frontend` in `./frontend`, `backend` in `./backend`.

Inside `frontend`:

- Web pages are in `pages/`.
- VitePress config and theme are in `.vitepress`.
- English (`pages/en/`, canonical) and simplified Chinese (`pages/zh-Hans/`) are supported.

## Commands

- `nix-shell shell.nix`: provide necessary Bun and Wrangler for development.
- `bun fix`: format and fix fixable lint errors (must run before `bun check`).
- `bun dev`: start dev servers.
- `bun check`: checks types, lint, and format, doesn't change code.
- `bun compile`: build the package.
- `bun <command> -F <package>`: run command in a specific package.
