---
name: mobile-ux-guard
description: Responsive design and mobile UI quality assurance guidelines to make the experience "the best" rather than a "compromise" when viewed on a smartphone.
trigger: During implementation requiring responsive support, or when layout collapse on smartphone display is reported.
---

# Mobile UX Guard

This skill guarantees "uncompromising comfort" on all device sizes.

## ⚙️ How to use

Apply the principles of `.agent/knowledge/ui_ux/design_logic.md` to the mobile environment.

1.  **Touch Target Check**: Ensure that the tap area of buttons and links is at least 44x44px.
2.  **Layout Evolution**: Ensure it's not just a mere reduction, but an optimal information arrangement for mobile (e.g., hamburger menu, bottom navigation).
3.  **Performance Check**: Verify that "Wow" factor is maintained without staggering animations even on mobile networks or low-spec devices.
4.  **No Layout Shift**: Check for layout shifts (CLS) during the loading of images or fonts.

## 🚨 Trigger Context

- When you start writing media queries (`sm:`, `md:`, etc.).
- When you finish the desktop version implementation and adjust the entire UI for responsiveness.
- When the user tells you "it's broken on mobile."

When this skill is triggered, always use BrowserAgent to actually verify the appearance in smartphone size and report back.
