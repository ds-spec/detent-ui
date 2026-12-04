export function useSideNew() {
  return true
}

/*
 * Fills for hand-built buttons, matched to the Button primitive (src/ui/Button, locked Dec 4):
 * the main action is ink, not blue (blue is for selection and focus), and there are no gradients.
 * New buttons should use <Button> or buttonLook() instead of these.
 */
export const BTN = {
  accent:
    'text-[var(--bg)] bg-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_0_0_0.5px_rgb(0_0_0/0.5),0_1px_2px_rgb(0_0_0/0.16)] hover:bg-[color-mix(in_oklch,var(--ink),var(--bg)_14%)] dark:shadow-[0_1px_2px_rgb(0_0_0/0.5)]',
  plate: 'text-ink bg-surface shadow-[0_0_0_0.5px_rgb(0_0_0/0.16),0_1px_1px_-1px_rgb(0_0_0/0.12),0_1px_2px_rgb(0_0_0/0.06)] hover:shadow-[0_0_0_0.5px_rgb(0_0_0/0.24),0_1px_1px_-1px_rgb(0_0_0/0.14),0_1px_3px_rgb(0_0_0/0.08)] dark:bg-surface-2 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.04),0_0_0_0.5px_rgb(255_255_255/0.14),0_1px_2px_rgb(0_0_0/0.5)]',
  track: 'bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] shadow-[inset_0_1px_2px_rgb(0_0_0/0.06),inset_0_0_0_1px_color-mix(in_oklch,var(--ink)_5%,transparent)]',
}
