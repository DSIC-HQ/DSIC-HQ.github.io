# DSIC Main Menu — Clean Interactive Emblem

This update removes the orbit rings, orbit nodes, decorative circuit-like elements, and
floating labels around the homepage emblem. The hero now shows only the official DSIC
logo.

The logo stays still by default in a fixed 3D perspective:
- Default tilt: 35° around the vertical axis, with a restrained secondary perspective.
- No automatic rotation, floating, or idle animation.
- On pointer movement, it responds subtly (maximum 2.4°).
- On pointer leave, it smoothly returns to its default angle.
- Touch devices and reduced-motion preferences do not receive pointer animation.

The official transparent logo and favicon are preserved.

## Install

Extract this ZIP into the existing Astro project root:

```bash
unzip -o ~/Downloads/DSIC-Website-Pro-Clean-Emblem-Update.zip -d .
npm run dev
```
