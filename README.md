# Caixa Simples: Controle Financeiro para Pequenos Empreendedores

Site gratuito e responsivo para pequenos empreendedores, MEIs e autônomos organizarem suas finanças e calcularem o preço de venda, sem cadastro e sem instalação.

Projeto Integrador (Extensão) Web Standard, Centro Universitário ENIAC.

**Site online:** https://danilofernandesdapaz.github.io/caixa-simples/

## Problema

Muitos pequenos empreendedores não sabem quanto realmente ganham e gastam: misturam o dinheiro pessoal com o do negócio, não registram vendas e gastos e definem preços sem calcular custos, taxas e margem de lucro.

## Páginas

| Página | Arquivo | O que faz |
|---|---|---|
| Início | `index.html` | Apresenta o objetivo e leva às outras páginas |
| Calculadora de preço | `calculadora.html` | Calcula o preço de venda e o lucro por unidade |
| Controle de caixa | `caixa.html` | Registra entradas e saídas e mostra o saldo |
| Dicas financeiras | `dicas.html` | Textos curtos de educação financeira |
| Sobre o projeto | `sobre.html` | Objetivo acadêmico e integrantes |

## Tecnologias

- HTML5 semântico
- CSS3 responsivo (funciona no celular)
- JavaScript puro (cálculos, validação dos formulários e controle do caixa)
- Banco de dados: `localStorage` do navegador (chave `caixaSimples.lancamentos`)

## Fórmula da calculadora

`preço = (custo + despesas) / (1 - (taxas% + margem%) / 100)`

Exemplo: custo 10, despesas 2, taxas 5% e margem 30% resultam em preço de R$ 18,46.

## Estrutura

```
index.html
calculadora.html
caixa.html
dicas.html
sobre.html
css/style.css
js/main.js
```

## Integrantes

- Danilo Fernandes - RA 223662026
- Paulo Henrique - RA 221432026
- Wesley Maia - RA 219972026
