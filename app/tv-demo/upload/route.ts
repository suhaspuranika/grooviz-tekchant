import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import path from 'path'

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const file = formData.get('file') as File | null
  const type = (formData.get('type') as string) || 'slide'

  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // Generate unique filename based on type
  const ext = file.name.split('.').pop() || 'png'
  const prefix = type === 'logo' ? 'logo' : 'slide'
  const filename = `${prefix}_${Date.now()}.${ext}`
  const filepath = path.join(process.cwd(), 'public', 'images', filename)

  await writeFile(filepath, buffer)

  return NextResponse.json({ url: `/images/${filename}` })
}
