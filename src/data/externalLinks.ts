// Konfigurasi tautan eksternal Opsi C (GitHub Pages + Google Form / Sheets).
// Isi melalui variabel lingkungan Vite pada berkas .env lokal atau GitHub Secrets.
export const EXTERNAL_LINKS = {
  serviceRequestFormUrl: (import.meta.env.VITE_GOOGLE_FORM_REQUEST_URL as string | undefined)?.trim() || '',
  helpdeskTicketFormUrl: (import.meta.env.VITE_GOOGLE_FORM_TICKET_URL as string | undefined)?.trim() || '',
  trackingSheetUrl: (import.meta.env.VITE_GOOGLE_SHEET_TRACK_URL as string | undefined)?.trim() || '',
};
