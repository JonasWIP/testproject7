import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'running',
    project: 'testproject7',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    framework: 'Next.js 14'
  })
}
