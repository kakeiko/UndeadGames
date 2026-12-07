# Componentes padrão (`src/components/ui`)

Toda tela do Undead é montada com estes componentes. Importe sempre pelo índice:

```tsx
import { Button, Heading, List, ListRow, ProgressBar } from "../ui";
```

Cores, fontes e espaçamentos vêm de `src/styles/tokens.css`. Para mudar o visual do
site inteiro, mude os tokens, não os componentes.

| Componente | Para que serve | Props principais |
|---|---|---|
| `Button` | Qualquer ação. Vira `<a>` se receber `href`. | `variant`: `primary` (uma por tela) · `ghost` · `link`; `size`: `md` · `lg` |
| `Container` | Centraliza na largura da página. | `as`: `div` · `main` · `section`… |
| `Heading` | Títulos em Rajdhani, caixa alta. | `level` (h1–h3, semântica) e `size` (`hero` · `xl` · `lg` · `md`, visual) |
| `SectionHeader` | Título de seção + resumo à direita. | `id`, `title`, `aside` |
| `List` + `ListRow` | Listas de jogos, metas, platinas. | `media`, `title`, `detail`, `middle`, `end`, `highlight="platinum"` |
| `GameCover` | Capa do jogo na Steam, com inicial se faltar. | `appid`, `name`, `width` |
| `SearchField` | Busca com botão de limpar. | `value`, `onChange`, `label` |
| `FilterTabs` | Filtros em que só um fica ativo. | `options` (com `count`), `value`, `onChange`, `label` |
| `ProgressBar` | Barra segmentada estilo XP. | `value`, `max`, `label`, `tone`: `blood` · `gold`, `caption` |
| `StatusText` | Estado curto ("Cumprida", "Platinado"). | `status`: `neutral` · `done` · `platinum` |
| `Stat` | Número grande com rótulo. | `value`, `label`, `tone` |
| `EmptyState` | Tela vazia que diz o que fazer. | `title`, `children`, `action` |
| `Avatar` | Foto do jogador ou inicial. | `src`, `name`, `size` |
| `Grave` + `Graveyard` | Lápides (identidade do Undead). | `name`, `epitaph`, `height`, `alive`, `rising` |

## Regras de cor

- **Vermelho (`--blood`)**: ação principal e progresso.
- **Ouro (`--gold`)**: só platina e pontos.
- **Verde (`--alive`)**: só meta cumprida.

Se uma cor aparece sem esse significado, está errada.

## Regras de fonte

- **Rajdhani** só em títulos, botões, abas e rótulos curtos, sempre em caixa alta.
- **Inter** em todo o resto, inclusive **todos os números**.
