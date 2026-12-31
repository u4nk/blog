const ALLOWED_USER = 'u4nk'

export async function onRequestPost({ request, env }) {
  const auth = request.headers.get('Authorization') || ''
  if (!auth.startsWith('Bearer ')) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const token = auth.slice(7)

  const userRes = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      'User-Agent': 'u4nk-blog-uploader'
    }
  })

  if (!userRes.ok) {
    return Response.json({ error: 'Invalid token' }, { status: 401 })
  }

  const user = await userRes.json()
  if (user.login !== ALLOWED_USER) {
    return Response.json({ error: 'Forbidden' }, { status: 403 })
  }

  const formData = await request.formData()
  const file = formData.get('file')
  if (!file || typeof file === 'string') {
    return Response.json({ error: 'No file provided' }, { status: 400 })
  }

  const name = file.name || 'file'
  const dotIdx = name.lastIndexOf('.')
  const ext = dotIdx > -1 ? name.slice(dotIdx + 1).toLowerCase().replace(/[^a-z0-9]/g, '') : ''
  const now = new Date()
  const prefix = `posts/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${crypto.randomUUID()}`
  const key = ext ? `${prefix}.${ext}` : prefix

  await env.MEDIA_BUCKET.put(key, file.stream(), {
    httpMetadata: { contentType: file.type || 'application/octet-stream' }
  })

  const baseUrl = (env.R2_PUBLIC_URL || 'https://res.u4nk.top').replace(/\/$/, '')
  return Response.json({
    ok: true,
    url: `${baseUrl}/${key}`,
    key
  })
}
