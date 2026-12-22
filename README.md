# Checklist de Custos e Rota — Webfoco (IXC)

App web (PWA) gratuito: abre pelo celular, instala na tela inicial e funciona offline.

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | Página principal |
| `style.css` | Visual (cores, fontes, layout mobile/desktop) |
| `config.js` | **Textos dos cards e tópicos — é o único arquivo que o gestor edita** |
| `core.js` | Lógica: etapas bloqueadas em ordem, progresso, fluxograma |
| `hero.js` | Relógio, nome/OS, carimbo de hora de cada etapa |
| `share.js` | Botão 📤 PDF (gera e compartilha o PDF) |
| `header.js`, `reset.js` | Cabeçalho fixo e botão ↺ reiniciar |
| `html2canvas.min.js` e `jspdf.umd.min.js` | Bibliotecas do PDF (já incluídas, funcionam offline) |
| `logo.jpg` e `icon-*.png` | Logo e ícones do app |
| `manifest.webmanifest`, `sw.js` | Transformam o site em app e habilitam o modo offline |

## Publicar de graça (GitHub Pages)
1. Crie um repositório no GitHub (ex.: `checklist-webfoco`) e envie **todo o conteúdo desta pasta** (Add file → Upload files).
2. Settings → Pages → Source: *Deploy from a branch* → Branch `main` / pasta `/ (root)` → Save.
3. Em ~1 minuto o app fica em `https://SEU-USUARIO.github.io/checklist-webfoco/`.
4. No celular: abra o link → menu do navegador → **Adicionar à tela inicial** (Android: *Instalar app*).

## Mudar os textos (gestor)
Abra `config.js` no GitHub → ícone do lápis → altere os textos → *Commit changes*.
Os técnicos recebem a versão nova na próxima vez que abrirem o app com internet.
Para excluir um card ou tópico, apague o bloco correspondente; para criar, copie um bloco existente.
Atenção às vírgulas e aspas: mantenha o formato do arquivo.

## APK (opcional)
Com o link do GitHub Pages, use o site pwabuilder.com → *Package for stores* → Android.
