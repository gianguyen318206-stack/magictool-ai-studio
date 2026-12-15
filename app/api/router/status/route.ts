import { NextResponse } from 'next/server';
import {
  AI_GATEWAY_BASE_URL,
  AI_CHAT_MODEL,
  getGatewayHeaders,
  isGatewayConfigured,
} from '@/lib/router-config';
import { isSupabaseConfigured } from '@/lib/supabase';
import { SUPPORT_MAGIC_MODELS } from '@/lib/constants';

export async function GET() {
  const defaultModels = SUPPORT_MAGIC_MODELS.map((m) => m.id);

  if (!isGatewayConfigured()) {
    return NextResponse.json({
      online: true,
      gatewayConfigured: false,
      supabaseConfigured: isSupabaseConfigured,
      mode: 'Cloud Fallback + Local FFmpeg',
      routerUrl: 'Built-in Fallback Mode',
      models: defaultModels,
    });
  }

  let gatewayHost = AI_GATEWAY_BASE_URL;
  try {
    gatewayHost = new URL(AI_GATEWAY_BASE_URL).origin;
  } catch {}

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${AI_GATEWAY_BASE_URL}/v1/models`, {
      headers: getGatewayHeaders(),
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json({
        online: false,
        gatewayConfigured: true,
        supabaseConfigured: isSupabaseConfigured,
        mode: 'Gateway Configured (Fallback Active)',
        routerUrl: gatewayHost,
        models: [AI_CHAT_MODEL, ...defaultModels],
      });
    }

    const data = await res.json();
    const models: string[] = Array.isArray(data?.data)
      ? data.data.map((m: { id?: string }) => m.id).filter(Boolean)
      : defaultModels;

    return NextResponse.json({
      online: true,
      gatewayConfigured: true,
      supabaseConfigured: isSupabaseConfigured,
      mode: 'OpenAI-Compatible Gateway',
      routerUrl: gatewayHost,
      models: models.length > 0 ? models : defaultModels,
    });
  } catch {
    return NextResponse.json({
      online: false,
      gatewayConfigured: true,
      supabaseConfigured: isSupabaseConfigured,
      mode: 'Gateway Configured (Fallback Active)',
      routerUrl: gatewayHost,
      models: [AI_CHAT_MODEL, ...defaultModels],
    });
  }
}
