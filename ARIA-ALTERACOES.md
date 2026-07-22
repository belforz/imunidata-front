# Alteracoes de Acessibilidade ARIA

Este documento resume as melhorias de acessibilidade implementadas nos componentes visuais para melhor suporte a leitores de tela no navegador.

## Objetivo

Padronizar semantica e anuncios ARIA em formularios, navegacao por abas, mensagens de feedback e areas de resposta, seguindo o padrao usado no dashboard.

## Arquivos alterados

- [src/components/card.tsx](src/components/card.tsx)
- [src/components/forms.tsx](src/components/forms.tsx)
- [src/components/page.tsx](src/components/page.tsx)
- [src/routes/index.tsx](src/routes/index.tsx)
- [src/ui/button.tsx](src/ui/button.tsx)
- [src/ui/errornotify.tsx](src/ui/errornotify.tsx)
- [src/ui/field.tsx](src/ui/field.tsx)
- [src/ui/icons.tsx](src/ui/icons.tsx)
- [src/ui/infoBox.tsx](src/ui/infoBox.tsx)
- [src/ui/responseArea.tsx](src/ui/responseArea.tsx)
- [src/ui/warnBox.tsx](src/ui/warnBox.tsx)

## Resumo das mudancas

### 1. Navegacao por abas (tabs)

Aplicada semantica WAI-ARIA para navegacao entre rotas:

- `role="tablist"` no container de abas.
- `role="tab"` em cada botao de rota.
- `aria-selected`, `aria-controls` e `tabIndex` para estado e foco.
- `role="tabpanel"` no painel de conteudo ativo.
- `aria-labelledby` conectando painel e aba ativa.
- Navegacao por teclado com `ArrowRight`, `ArrowLeft`, `Home` e `End`.
- Foco automatico no painel ativo apos troca de aba para leitura imediata no leitor de tela.
- Anuncio da secao ativa via regiao discreta com `role="status"` e `aria-live="polite"`.

Referencias:

- [src/routes/index.tsx](src/routes/index.tsx)
- [src/components/page.tsx](src/components/page.tsx)

### 2. Formularios por operacao

Cada bloco de operacao passou a ter semantica clara para leitor de tela:

- GET, POST, PUT e DELETE com `role="form"`.
- `aria-label` descritivo por operacao.
- `aria-busy` durante requisicoes.
- Grupos de campos de busca com `role="group"`.

Referencia:

- [src/components/forms.tsx](src/components/forms.tsx)

### 3. Associacao correta de labels e campos

Componente de campo atualizado para garantir associacao explicita:

- Uso de `useId()`.
- `label` com `htmlFor`.
- `input` e `select` com `id` correspondente.

Referencia:

- [src/ui/field.tsx](src/ui/field.tsx)

### 4. Upload de arquivo acessivel

Melhoria no campo de importacao:

- `label` associado ao input de arquivo com `htmlFor`.
- `aria-describedby` para instrucoes de uso.
- Texto de ajuda com classe visualmente oculta para leitores de tela.

Referencia:

- [src/components/forms.tsx](src/components/forms.tsx)

### 5. Feedback e avisos com live regions

Mensagens agora sao anunciadas de forma apropriada:

- `InfoBox` com `role="note"` e `aria-live="polite"`.
- `WarnBox` com `role="alert"` e `aria-live="assertive"`.
- `ErrorNotify` com `role="alert"`, `aria-live="assertive"` e botao de fechar acessivel.

Referencias:

- [src/ui/infoBox.tsx](src/ui/infoBox.tsx)
- [src/ui/warnBox.tsx](src/ui/warnBox.tsx)
- [src/ui/errornotify.tsx](src/ui/errornotify.tsx)

### 6. Area de resposta da API acessivel

Bloco de resposta padronizado para anuncios de estado:

- Container como `section` com `aria-label`.
- `aria-busy` durante carregamento.
- Estados de carregando/erro/aguardando com `role="status"` ou `role="alert"`.
- Regiao principal com `aria-live="polite"`.
- JSON com `aria-label` descritivo.

Referencia:

- [src/ui/responseArea.tsx](src/ui/responseArea.tsx)

### 7. Reuso acessivel em botoes e icones

Componentes base foram preparados para melhor reuso:

- `Button` com `type="button"`, `aria-label`, `aria-disabled`, `aria-controls` e `aria-expanded`.
- `Icons` com suporte a modo decorativo (`aria-hidden`) e modo anunciado (`role="img"` + `aria-label`).

Referencias:

- [src/ui/button.tsx](src/ui/button.tsx)
- [src/ui/icons.tsx](src/ui/icons.tsx)

### 8. Estruturacao semantica no card

Separacao em regioes para facilitar navegacao assistiva:

- Regiao do formulario.
- Regiao de resultado.

Referencia:

- [src/components/card.tsx](src/components/card.tsx)

## Dashboard como referencia

O dashboard ja possuia boas praticas importantes e foi mantido como base de padrao:

- Estado de carregamento com `role="status"`.
- Uso de `aria-live`, `aria-busy` e rotulos descritivos para secoes e graficos.

Referencia:

- [src/components/dashboard.tsx](src/components/dashboard.tsx)

## Validacao tecnica

- Verificacao de erros: sem erros nos arquivos alterados.
- Build executado com sucesso (`npm run build`).
- Observacao: existe apenas aviso de tamanho de chunk do Vite, sem relacao com acessibilidade.

## Proximo passo recomendado

Implementar navegacao por teclado com setas esquerda/direita nas abas para aderencia completa ao padrao de tabs WAI-ARIA.
