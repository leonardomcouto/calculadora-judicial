export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  // Permitir assets estáticos
  if (
    path.startsWith("/_next/") ||
    path.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|txt)$/)
  ) {
    return context.env.ASSETS.fetch(request);
  }

  // Para rotas não encontradas, servir index.html
  const indexUrl = new URL("/index.html", url.origin);
  return context.env.ASSETS.fetch(new Request(indexUrl, { method: "GET" }));
}
