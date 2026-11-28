import { createHmac, timingSafeEqual } from "node:crypto";

function secret() {
  const value = process.env.CONTACT_SIGNING_SECRET;
  if (!value) throw new Error("CONTACT_SIGNING_SECRET is not set");
  return value;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export interface ContactToken {
  /** ClickUp task id of the contact. */
  id: string;
  /** First name, for the step-2 greeting. */
  n: string;
  /** Option chosen in step 1. */
  i: string;
  /** Expiry, epoch seconds. */
  e: number;
}

export const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

export function signContactToken(data: Omit<ContactToken, "e">) {
  const payload = Buffer.from(
    JSON.stringify({
      ...data,
      e: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS,
    } satisfies ContactToken),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyContactToken(token: string | undefined) {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return null;
  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as ContactToken;
    return data.e > Date.now() / 1000 ? data : null;
  } catch {
    return null;
  }
}

/** Form timestamp, signed so a bot cannot forge a "filled slowly" value. */
export function signFormTime(now = Date.now()) {
  const ts = String(now);
  return `${ts}.${sign(`ts:${ts}`)}`;
}

export function secondsSinceFormTime(value: string | undefined) {
  if (!value) return null;
  const [ts, signature] = value.split(".");
  if (!ts || !signature || !safeEqual(signature, sign(`ts:${ts}`))) return null;
  return (Date.now() - Number(ts)) / 1000;
}

export function safeSecretMatch(a: string | null, b: string | undefined) {
  return !!a && !!b && safeEqual(a, b);
}
