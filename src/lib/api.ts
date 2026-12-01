/**
 * Digivora — Centralized API Layer
 *
 * During Phase 01–14 (frontend-only), this module returns
 * typed mock data from src/data/*.
 *
 * In Phase 16 (WordPress integration), replace each function
 * body with a fetch() call to the WordPress REST API.
 * The WordPress base URL is read from the environment variable
 * VITE_WP_API_URL defined in .env.local.
 */

import type { Inquiry } from '@/types/inquiry'

/** Phase 14 never transmits or persists inquiry details. */
export async function submitInquiry(_inquiry: Inquiry) {
  return { status: 'unavailable' as const, message: 'Online submission is unavailable. Your request has not been sent or stored.' }
}

export const WP_API_URL =
  import.meta.env.VITE_WP_API_URL ?? 'https://cms.digivora.com/wp-json/wp/v2'

/** Generic typed fetch helper — will be used in Phase 16. */
export async function apiFetch<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${WP_API_URL}${endpoint}`)
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`)
  }
  return res.json() as Promise<T>
}
