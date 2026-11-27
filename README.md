# Mira

Landing page da Mira, plataforma de gerenciamento de projetos e tarefas para equipes.

É um site estático: HTML, CSS e JavaScript, sem build e sem dependências.

## Rodar localmente

```sh
node server.js
```

Abra http://localhost:4173. Para ver a página parada, sem a abertura e sem as cenas fixas da rolagem, acrescente `?still` ao endereço.

## O que tem aqui

| Arquivo | Para quê |
| --- | --- |
| `index.html` | Estrutura da página, SEO e dados estruturados (JSON-LD) |
| `styles.css` | Identidade visual, componentes e movimento na rolagem |
| `app.js` | Quadro de exemplo, abas do explorador, formulário e animações |
| `server.js` | Servidor estático, só para desenvolvimento |
| `pesquisa-e-decisoes.md` | Pesquisa e decisões por trás da estrutura e do texto |

## Pendências

- Os botões "Entrar" e "Criar conta" apontam para `/login` e `/cadastro`, rotas que ainda não existem.
- Arquivos da fonte Glacial Indifference. Até lá, o texto usa Outfit.
- Endereço final, imagem de compartilhamento (`og:image`) e URL canônica.
