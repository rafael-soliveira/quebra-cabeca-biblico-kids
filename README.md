# 📖 Quebra-Cabeça Bíblico Kids

Webapp responsivo de quebra-cabeças com histórias da Bíblia, para crianças a partir de **4 anos**.
Funciona no celular (em pé ou deitado), no tablet e no computador, direto no navegador.

- **17 histórias** com ilustrações vetoriais (SVG) desenhadas para o jogo: nítidas em qualquer tela, sem pixelização
- **6, 9 ou 12 peças** (mínimo de 6): Fácil, Médio e Difícil
- **Toque em duas peças** ou **arraste** para trocar de lugar; peças certas "grudam" e ficam verdes
- Segure o modelo para espiar a imagem; tela de parabéns com confete, som e vibração
- Progresso salvo no próprio aparelho (`localStorage`), sem conta, sem anúncios e sem coleta de dados
- Área dos pais protegida por uma pergunta de adulto (sons, vibração, apagar progresso)
- Sons sintetizados com WebAudio: nenhum arquivo de áudio para baixar, funciona offline depois de carregado
- Instalável como app (manifest PWA)

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:5173
```

Outros comandos:

```bash
npm run typecheck  # checagem de tipos
npm run build      # gera ./dist
npm run preview    # serve o build de produção
```

## Estrutura

```
src/
  scenes/       # ilustrações SVG: kit.tsx (pessoas, animais, plantas…) + uma cena por história
  lib/          # puzzle (lógica), stories (lista), sound (WebAudio), storage, router (hash), app (contexto)
  components/   # PuzzleBoard (arrastar/tocar), SceneArt, LevelPicker, Confetti, Icons
  screens/      # Home, Stories, Game, Parents
  styles/app.css
```

### Como as peças funcionam

Cada história é um componente SVG 800×600. O tabuleiro define a ilustração **uma única vez** (`<g id="puzzle-art">`)
e cada peça é um recorte (`viewBox`) dessa mesma arte via `<use>`. Por isso as peças ficam nítidas em qualquer
resolução e a quantidade de peças é só um parâmetro de grade (`src/lib/puzzle.ts`).

### Adicionando uma história

1. Crie a cena em `src/scenes/` usando as peças de `kit.tsx` (viewBox 800×600; use ids de gradiente únicos).
2. Registre-a em `src/lib/stories.ts`.

## Publicação

### Cloudflare (Workers Static Assets)

`wrangler.jsonc` já aponta para `./dist`.

```bash
npx wrangler login      # uma vez
npm run deploy          # build + publicação
```

Deploy automático a cada push na `main`: o workflow `.github/workflows/deploy.yml` publica usando os secrets
`CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` do repositório. Alternativa sem secrets: no painel da Cloudflare,
**Workers & Pages → Create → Import a repository**, com build `npm run build` e deploy `npx wrangler deploy`.

## Histórico

A versão original em React Native/Expo está preservada no primeiro commit do repositório.

## Licença

Livre para uso educacional e infantil.
