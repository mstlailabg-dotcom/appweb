import { NextResponse } from "next/server";

export function jsonSuccess<T extends Record<string, unknown>>(payload: T, init?: ResponseInit) {
  return NextResponse.json({ success: true, ...payload }, init);
}

export function jsonError(message: string, status = 500, extra?: Record<string, unknown>) {
  return NextResponse.json({ success: false, message, ...extra }, { status });
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong.") {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}
