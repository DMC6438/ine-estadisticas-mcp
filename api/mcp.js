import server from '../worker.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({error: 'Method not allowed'});
    return;
  }
  const request = new Request('https://ine-estadisticas-mcp.vercel.app/mcp', {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: JSON.stringify(req.body ?? {})
  });
  const response = await server.fetch(request);
  res.status(response.status);
  for (const [key, value] of response.headers) {
    if (['content-type','cache-control'].includes(key)) res.setHeader(key, value);
  }
  res.end(await response.text());
}
