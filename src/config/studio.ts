/**
 * Base URL for the external RIVOX 2.0 3D Digital Twin application.
 * Override via VITE_STUDIO_URL in .env / deployment environment.
 */
export const STUDIO_URL: string =
  (import.meta.env.VITE_STUDIO_URL as string | undefined)?.trim() || 'http://127.0.0.1:5173';
