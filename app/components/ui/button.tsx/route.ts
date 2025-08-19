import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'components', 'ui', 'button.tsx')
    const fileContent = fs.readFileSync(filePath, 'utf8')

    return new NextResponse(fileContent, {
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*',
      },
    })
  } catch {
    return NextResponse.json(
      { error: 'Failed to load button component' },
      { status: 500 }
    )
  }
}
