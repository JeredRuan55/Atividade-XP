# Racha Contas - Arquiteto XP Edition 🚀

Sistema de gestão de despesas em grupo focado em simplicidade, agilidade e qualidade técnica.

## 🛠 Práticas de Extreme Programming (XP) Aplicadas

### 1. Test-Driven Development (TDD)
- Todas as validações críticas (`validacoes.js`) e a refatoração de lógica legada (`refatorar.js`) foram desenvolvidas seguindo o ciclo **Red-Green-Refactor**.
- Os testes garantem 100% de cobertura nos caminhos de decisão do cálculo de descontos.

### 2. Design Simples
- Arquitetura de SPA (Single Page Application) em um único arquivo para facilitar o deploy e reduzir a complexidade de roteamento.
- Uso de **Tailwind CSS** para um UI premium com esforço mínimo de manutenção de CSS.

### 3. Pequenas Versões (Small Releases)
- O sistema divide o fluxo em fases claras: **Coleta** (apenas adição) e **Pagamento** (liquidação), permitindo entregas incrementais de valor.

### 4. Integração Contínua (CI)
- Configurado via GitHub Actions para validação automática de cada alteração de código.

## 🚀 Como Executar

### Localmente
1. Instale as dependências: `npm install`
2. Execute os testes: `npm test`
3. Abra o `index.html` no navegador.

### Deploy
- O projeto está pronto para ser hospedado no **GitHub Pages** apontando para a raiz do repositório.

## 📊 Estrutura de Arquivos
- `index.html`: Aplicação principal (Frontend + Logic).
- `validacoes.js`: Módulo de regras de negócio validadas por TDD.
- `refatorar.js`: Código legado transformado em Clean Code.
- `.github/workflows/ci.yml`: Pipeline de automação.
