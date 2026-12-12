# DSIC Website — Starter implementation

This archive is an overlay for the existing `DSIC-Website-Pro` Astro project. It includes the shared layout, responsive navigation, dark/light theme, global design tokens, and six independent pages.

## Apply

From the project directory:

```bash
unzip -o ~/Downloads/DSIC-Website-Pro-Starter.zip -d .
npm run dev
```

If you saved the ZIP elsewhere, adjust the archive path.

## Notes

- Built for the existing Astro project; no additional npm packages are required.
- Google Fonts are loaded remotely (DM Sans and Manrope). A system fallback is defined.
- Theme preference is stored in localStorage.
- The contact page intentionally does not expose a public incident-report form.
- Review `AGENTS.md` in the project before applying changes if it contains project-specific instructions.
