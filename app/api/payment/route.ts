import { NextResponse } from 'next/server'

// Payments are no longer required. Do not collect payment evidence.
export async function POST() {
  return NextResponse.json({ success: true, free: true, message: "Platforma bepul. To‘lov talab qilinmaydi." })
}
