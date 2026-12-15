---
"@discuss-ds/ui": minor
---

New `Drawer` (bottom sheet), shadcn's Drawer on vaul: `Drawer`, `DrawerTrigger`, `DrawerClose`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`. It slides up from the bottom of the screen on the same scrim as `Dialog`, traps focus, closes with Escape, a tap on the scrim or a swipe down, is never taller than the screen less 96px (the body scrolls), and its footer clears a phone's home indicator. Adds the `vaul` dependency.
