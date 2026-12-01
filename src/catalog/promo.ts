export type Promo = { price: number; off: string; until: string; ends: number; name?: string }

export const REGIONAL: Record<string, { price: number; off: string; name: string }> = {
  IN: { price: 59, off: '40%', name: 'India price' },
}

export const PROMO: Promo | null = null

export const promoLive = (promo: Promo | null, now = Date.now()): promo is Promo => !!promo && now < promo.ends
