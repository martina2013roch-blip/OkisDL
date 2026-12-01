/** Formas de las respuestas de la API, compartidas por web y backend. */
export interface HealthResponse {
  status: 'ok';
  database: 'up';
}

export interface OnboardingDraftResponse {
  id: string;
}

export interface ApiErrorBody {
  message: string;
  issues?: { field: string; code: string }[];
}
