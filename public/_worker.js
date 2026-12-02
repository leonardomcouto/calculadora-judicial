export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Permitir assets estáticos
    if (
      path.startsWith("/_next/") ||
      path.startsWith("/static/") ||
      path.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/)
    ) {
      return env.ASSETS.fetch(request);
    }

    // Para todas as outras rotas, servir index.html
    const indexResponse = await env.ASSETS.fetch(
      new Request(new URL("/index.html", url), {
        method: "GET",
      })
    );

    return new Response(indexResponse.body, {
      status: 200,
      headers: indexResponse.headers,
    });
  },
};
