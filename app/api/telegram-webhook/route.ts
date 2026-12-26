import { NextResponse } from 'next/server'

// Legacy slide payment approvals are retired.
export async function GET() {
  return NextResponse.json({ isApproved: true, free: true })
}
export async function POST() {
  return NextResponse.json({ ok: true, free: true })
}
