"use server";

import { createClient } from "@/lib/supabase/server";
import { fail, ok, type ActionResult } from "@/lib/result";
import { DEMO_EMAIL } from "@/lib/demo";

// 발표 시연용: 데모 계정은 메일 링크 없이 바로 로그인한다. 비밀번호는 서버 환경 변수(DEMO_PASSWORD)에만 둔다.
export async function demoSignIn(email: string): Promise<ActionResult<null>> {
  const password = process.env.DEMO_PASSWORD;
  if (email.trim().toLowerCase() !== DEMO_EMAIL || !password) return fail("VALIDATION", "데모 계정이 아니에요");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: DEMO_EMAIL, password });
  if (error) return fail("INTERNAL", "로그인하지 못했어요. 잠시 후 다시 시도해 주세요");
  return ok(null);
}
