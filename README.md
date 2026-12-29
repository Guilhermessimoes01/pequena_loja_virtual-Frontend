# Juntos — Checkout Front-end

Aplicação responsiva de loja e checkout construída para o desafio técnico de Desenvolvedor Front-end Júnior.

## Funcionalidades

- Seleção de planos e quantidade
- Validação de nome e e-mail
- Escolha entre Pix e cartão em staging
- Estados de carregamento, sucesso, pendência e falha
- Mock automático identificado quando nenhuma chave é configurada
- Interface responsiva e acessível por teclado

## Tecnologias

- React 19
- TypeScript
- Vite
- CSS responsivo

## Arquitetura

Por respeito à restrição do desafio de não desenvolver back-end, o projeto usa uma arquitetura modular inspirada em microserviços no navegador:

- `src/modules/catalog`: dados e componentes do catálogo
- `src/modules/checkout`: formulário, validações e estados visuais
- `src/modules/payment`: adapter oficial da gateway e tipos de pagamento

Nenhum servidor próprio é criado. A aplicação conversa diretamente com o recurso client-side suportado pela gateway.

## Executar localmente

```bash
npm install
npm run dev
```

Acesse a URL exibida pelo Vite.

## Configuração da gateway

Copie o arquivo de exemplo:

```bash
copy .env.example .env
```

Configure apenas no ambiente local:

```env
VITE_GATEWAY_BASE_URL=https://www.juntosefaz.com.br/gateway/api/v1
VITE_GATEWAY_STAGING_TOKEN=SEU_TOKEN_STAGING_LOCAL
```

Sem token, a aplicação usa um mock `simulated: true`. O mock não representa uma aprovação real e demonstra o fluxo integral.

Não registre credenciais administrativas no navegador nem publique o token em repositórios públicos. Variáveis `VITE_*` podem ser incluídas no bundle publicado.

## Gateway utilizada

Juntos Se Faz Gateway — ambiente staging.

- Landing: https://www.juntosefaz.com.br/gateway
- API: https://www.juntosefaz.com.br/gateway/docs
- Base: https://www.juntosefaz.com.br/gateway/api/v1

O projeto usa `POST /payments`, Bearer token e trata estados `pending`, `approved`, `declined` e `failed`. Não há Swagger próprio porque o desafio proíbe back-end.

## Validação

```bash
npm run build
npm run lint
```

## Uso de inteligência artificial

Projeto desenvolvido com auxílio do Copilot AI para estruturação da interface, organização modular, implementação do adapter de pagamento, documentação e validação. Os arquivos gerados foram revisados pela execução de build e lint.
