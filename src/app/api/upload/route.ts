import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const contentType = req.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file') as File | null;
      const imageUrlInput = formData.get('imageUrl') as string | null;

      if (imageUrlInput && imageUrlInput.trim()) {
        return NextResponse.json({ url: imageUrlInput.trim() });
      }

      if (!file) {
        return NextResponse.json({ error: 'No image file or URL provided' }, { status: 400 });
      }

      // Convert file buffer to Data URL (base64) so it works seamlessly out-of-the-box without external cloud storage keys needed
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const mimeType = file.type || 'image/jpeg';
      const base64Data = buffer.toString('base64');
      const dataUrl = `data:${mimeType};base64,${base64Data}`;

      return NextResponse.json({ url: dataUrl });
    }

    const body = await req.json();
    if (body.url) {
      return NextResponse.json({ url: body.url });
    }

    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  } catch (err: any) {
    console.error('Image upload error:', err);
    return NextResponse.json({ error: 'Failed to process image upload' }, { status: 500 });
  }
}
