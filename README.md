# IA Revezamento

Chat que usa as cotas gratuitas de várias IAs (Gemini, Groq, Cerebras, OpenRouter, Z.ai, SambaNova, Mistral, Cohere, Hugging Face, Pollinations, NVIDIA, Cloudflare e Ollama local). Quando a cota de uma acaba, a próxima da fila recebe a conversa inteira, os arquivos e as imagens do projeto e continua de onde parou.

## Publicação (produção)

O deploy é automático pelo GitHub Actions (`.github/workflows/deploy.yml`): a cada push na `main` o workflow confere a sintaxe, minifica o JS e o CSS com nomes versionados (`scripts/build.sh`) e publica a pasta `dist/` no GitHub Pages.

Configuração única: **Settings › Pages › Build and deployment › Source: GitHub Actions**.

Endereço: https://iagolirapasssos.github.io/ia-revezamento/

Para testar a versão de produção localmente: `bash scripts/build.sh && npx serve dist`.

## Segurança

- Política de segurança de conteúdo (CSP): só roda o script do próprio site, nada de scripts de terceiros, sem iframes, sem formulários externos.
- Nenhuma dependência externa nem CDN: o código é todo deste repositório.
- Respostas das IAs são exibidas com HTML escapado (sem execução de código vindo do modelo); links só `https`, abertos com `noopener noreferrer`.
- A chave do Gemini vai no cabeçalho, não na URL.

## Como funciona o revezamento

- A ordem em ⚙️ define a fila. A primeira IA disponível responde.
- Ao receber erro de cota diária (429/402 com "per day", "quota", "credits"), a IA fica marcada como esgotada até a meia-noite.
- Erro de limite por minuto: pausa de 20 a 60 s e passa para a próxima.
- Contexto grande demais: corta as mensagens mais antigas e tenta de novo.
- Você também pode definir limites próprios (pedidos/tokens por dia) para trocar antes do erro.
- Cada IA recebe o histórico ajustado ao tamanho do contexto dela. Imagens vão como imagem para modelos que enxergam e como aviso em texto para os outros.

## Segurança das chaves

As chaves ficam só no IndexedDB do seu navegador. Ninguém que abra o seu GitHub Pages vê as suas chaves. Mesmo assim, não use o app em computador compartilhado e prefira chaves só de plano grátis.

## Proxy para NVIDIA e Cloudflare (opcional)

Essas APIs não aceitam chamadas diretas do navegador (CORS). Um Cloudflare Worker grátis resolve:

```js
export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors() });
    const url = new URL(req.url);
    // ex.: https://seu-worker.workers.dev/https://integrate.api.nvidia.com/v1/chat/completions
    const alvo = url.pathname.slice(1) + url.search;
    const permitidos = ['https://integrate.api.nvidia.com/', 'https://api.cloudflare.com/'];
    if (!permitidos.some(p => alvo.startsWith(p))) return new Response('bloqueado', { status: 403 });
    const r = await fetch(alvo, { method: req.method, headers: { 'Content-Type': 'application/json', Authorization: req.headers.get('Authorization') || '' }, body: req.method === 'GET' ? null : req.body });
    return new Response(r.body, { status: r.status, headers: { ...Object.fromEntries(r.headers), ...cors() } });
  }
};
function cors() { return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' }; }
```

Depois, em ⚙️, troque a "URL base" da NVIDIA para `https://seu-worker.workers.dev/https://integrate.api.nvidia.com/v1`.

## Ollama local

Rode `OLLAMA_ORIGINS=* ollama serve` e ligue o provedor "Personalizado / Ollama local".
