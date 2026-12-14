/**
 * The Button look as plain data and class strings, with no client code, so server components can use it too.
 * <Button> (src/ui/Button.tsx) renders it as a motion button; buttonLook() spreads it onto <Link> or <a>.
 */

export type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type Size = 'sm' | 'md' | 'lg'

// Height, horizontal padding, gap, icon size. Under a coarse pointer sm and md grow to 36 so they stay tappable.
export const SPEC: Record<Size, { h: number; px: number; gap: number; icon: number; type: 12 | 13 | 14 }> = {
  sm: { h: 28, px: 10, gap: 6, icon: 14, type: 12 },
  md: { h: 32, px: 12, gap: 6, icon: 16, type: 13 },
  lg: { h: 36, px: 14, gap: 8, icon: 16, type: 14 },
}

export const SIZE: Record<Size, string> = {
  sm: 'h-7 pointer-coarse:h-9 gap-1.5 px-2.5 f-type-12',
  md: 'h-8 pointer-coarse:h-9 gap-1.5 px-3 f-type-13',
  lg: 'h-9 pointer-coarse:h-10 gap-2 px-3.5 f-type-14',
}
// An icon side gives back 2px so the label still reads as centred.
export const LEAD: Record<Size, string> = { sm: 'pl-2', md: 'pl-2.5', lg: 'pl-3' }
export const TRAIL: Record<Size, string> = { sm: 'pr-2', md: 'pr-2.5', lg: 'pr-3' }
export const SQUARE: Record<Size, string> = { sm: 'size-7 pointer-coarse:size-9', md: 'size-8 pointer-coarse:size-9', lg: 'size-9 pointer-coarse:size-10' }

/**
 * The same look on a link: spread onto <Link> or <a>. Press scale comes from CSS here, since links aren't motion elements.
 * `extra` adds layout classes (hidden sm:flex and the like) without touching the button's own.
 */
export function buttonLook({
  variant = 'secondary',
  size = 'md',
  lead,
  trail,
  icon,
  extra = '',
}: { variant?: Variant; size?: Size; lead?: boolean; trail?: boolean; icon?: boolean; extra?: string } = {}) {
  const pad = icon ? SQUARE[size] : `${SIZE[size]} ${lead ? LEAD[size] : ''} ${trail ? TRAIL[size] : ''}`
  return { 'data-variant': variant, className: `f-btn f-btn-link ${pad} ${extra}` }
}
