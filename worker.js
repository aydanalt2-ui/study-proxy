export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Not found', { status: 404 });
    if (request.headers.get('X-Password') !== env.PASSWORD)
      return new Response('Unauthorized', { status: 401 });
    const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + env.OPENROUTER_KEY
      },
      body: JSON.stringify(await request.json())
    });
    return new Response(resp.body, { status: resp.status,
      headers: { 'Content-Type': 'application/json' } });
  }
};
