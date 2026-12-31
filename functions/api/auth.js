export async function onRequestGet({ env }) {
  const url = new URL('https://github.com/login/oauth/authorize')
  url.searchParams.set('client_id', env.GITHUB_CLIENT_ID)
  url.searchParams.set('redirect_uri', 'https://blog.u4nk.top/api/callback')
  url.searchParams.set('scope', 'repo user')

  return Response.redirect(url.toString(), 302)
}
