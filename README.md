# FolhaFácil

Gerador interativo de atividades para impressão em folha A4. Feito para professores que precisam montar provas e exercícios sem brigar com o Word.

## Recursos

- **Construtor drag-and-drop** — adicione e reordene blocos na folha
- **Tipos de questão:** cabeçalho, múltipla escolha, objetiva, objetiva justificativa, somatória, descritiva, caça-palavras, ligar colunas, texto com lacunas
- **Preview A4 WYSIWYG** em tempo real
- **CSS `@media print`** otimizado (sem chrome da interface na impressão)
- **Exportação PDF** no navegador via `html2pdf.js`

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (geralmente `http://localhost:5173`).

## Uso rápido

1. Clique nos blocos da barra esquerda para adicionar à folha
2. Clique em um bloco no preview e edite à direita
3. Arraste pelo ícone ⠿ para reordenar
4. Use **Imprimir** ou **Exportar PDF**

## Build

```bash
npm run build
npm run preview
```
