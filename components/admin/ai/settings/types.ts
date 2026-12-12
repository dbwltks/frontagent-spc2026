export type OrganizationAiSettings = {
  llm_provider: string;
  llm_model: string;
  decision_model: string | null;
  ai_enabled?: boolean;
  voice_enabled: boolean;
  voice_mode: string;
  voice_stt_provider: string;
  voice_stt_model: string;
  voice_tts_provider: string;
  voice_tts_model: string;
  voice_tts_voice: string;
  elevenlabs_model: string | null;
  elevenlabs_voice_id: string | null;
  realtime_model: string;
  realtime_voice: string;
  voice_response_style: string;
  monthly_budget_limit_cents: number | null;
  monthly_token_limit: number | null;
  company_name?: string | null;
  greeting_message?: string | null;
};

export type OrganizationAiSettingsOptions = {
  llm_models?: string[];
  voice_modes?: string[];
  voice_response_styles?: string[];
  stt_providers?: string[];
  stt_models_by_provider?: Record<string, string[]>;
  tts_providers?: string[];
  tts_models_by_provider?: Record<string, string[]>;
  tts_voices_by_model?: Record<string, string[]>;
  elevenlabs_models?: string[];
  elevenlabs_voices_endpoint?: string;
  elevenlabs_realtime_session_endpoint?: string;
  realtime_transport_providers?: string[];
  realtime_voice_providers?: string[];
  realtime_models?: string[];
  realtime_voices?: string[];
  recommended_templates?: Array<Partial<OrganizationAiSettings> & { name: string }>;
};

export type OrganizationAiSettingsResponse = {
  settings: OrganizationAiSettings;
  options?: OrganizationAiSettingsOptions;
};

export type OrganizationAiSettingsForm = Omit<
  OrganizationAiSettings,
  | "ai_enabled"
  | "decision_model"
  | "elevenlabs_model"
  | "elevenlabs_voice_id"
  | "monthly_budget_limit_cents"
  | "monthly_token_limit"
  | "company_name"
  | "greeting_message"
> & {
  ai_enabled: boolean;
  decision_model: string;
  elevenlabs_model: string;
  elevenlabs_voice_id: string;
  monthly_budget_limit_cents: string;
  monthly_token_limit: string;
  company_name: string;
  greeting_message: string;
};

export const defaultOrganizationAiSettingsForm: OrganizationAiSettingsForm = {
  llm_provider: "openai",
  llm_model: "gpt-6-luna",
  decision_model: "",
  ai_enabled: true,
  voice_enabled: true,
  voice_mode: "pipeline",
  voice_stt_provider: "openai",
  voice_stt_model: "gpt-transcribe",
  voice_tts_provider: "openai",
  voice_tts_model: "gpt-4o-mini-tts",
  voice_tts_voice: "marin",
  elevenlabs_model: "eleven_flash_v2_5",
  elevenlabs_voice_id: "",
  realtime_model: "gpt-realtime-2",
  realtime_voice: "marin",
  voice_response_style: "friendly_short",
  monthly_budget_limit_cents: "",
  monthly_token_limit: "",
  company_name: "",
  greeting_message: "",
};

export const providerOptions = ["openai"];
// 서버(/organization-ai-settings)가 options.llm_models를 내려주지 못했을 때의 폴백.
export const llmModelOptions = ["gpt-6-luna", "gpt-6.1-terra", "gpt-6-sol", "gpt-6.1-sol", "gpt-6-astra"];
