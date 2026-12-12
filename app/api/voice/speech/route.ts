import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServiceClient } from "../../../../lib/supabase/service";
import { OrganizationAccessError, resolvePublicOrganization } from "../../../../lib/org/resolveOrganization";
import { resolveTtsConfig, synthesizeSpeech } from "../../../../lib/ai/tts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const organizationId = typeof body?.organization_id === "string" ? body.organization_id : null;
  const text = typeof body?.text === "string" ? body.text.trim() : "";

  if (!organizationId || !text) {
    return NextResponse.json({ error: "organization_id, text가 필요합니다." }, { status: 400 });
  }

  try {
    await resolvePublicOrganization(organizationId);
  } catch (err) {
    if (err instanceof OrganizationAccessError) {
      return NextResponse.json({ error: err.message }, { status: 403 });
    }
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }

  const supabase = createSupabaseServiceClient();
  const { data: settings } = await supabase
    .from("organization_ai_settings")
    .select("ai_enabled, elevenlabs_voice_id, elevenlabs_model, voice_tts_provider, voice_tts_model, voice_tts_voice")
    .eq("organization_id", organizationId)
    .maybeSingle();

  if (settings?.ai_enabled === false) {
    return NextResponse.json({ error: "현재 AI 응답이 꺼져 있습니다." }, { status: 503 });
  }

  const tts = resolveTtsConfig(settings);
  if (!tts) {
    return NextResponse.json({ error: "이 조직에 TTS voice가 설정되지 않았습니다." }, { status: 500 });
  }

  try {
    const { audio, contentType } = await synthesizeSpeech(text, tts);
    return new Response(new Uint8Array(audio), { headers: { "Content-Type": contentType } });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
