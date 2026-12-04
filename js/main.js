"use strict";
const brl = n => n.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const num = id => parseFloat(document.getElementById(id).value.replace(",", "."));

/* ===== Calculadora de preço ===== */
const formCalc = document.getElementById("formCalc");
if (formCalc) {
  formCalc.addEventListener("submit", e => {
    e.preventDefault();
    const erro = document.getElementById("erroCalc"), res = document.getElementById("resCalc");
    const custo = num("custo"), desp = num("desp") || 0, taxa = num("taxa") || 0, marg = num("marg");
    res.hidden = true;
    if (isNaN(custo) || custo <= 0) { erro.textContent = "Informe um custo maior que zero."; return; }
    if (isNaN(marg) || marg < 0) { erro.textContent = "Informe a margem de lucro desejada."; return; }
    if (desp < 0 || taxa < 0) { erro.textContent = "Despesas e taxas não podem ser negativas."; return; }
    if (taxa + marg >= 100) { erro.textContent = "Taxas + margem devem somar menos de 100%."; return; }
    erro.textContent = "";
    const base = custo + desp;
    const preco = base / (1 - (taxa + marg) / 100);
    const lucro = preco * marg / 100;
    res.innerHTML = `Preço de venda sugerido: <strong>${brl(preco)}</strong><br>Lucro por unidade: <b>${brl(lucro)}</b> (${marg}% do preço)<br>Taxas por unidade: ${brl(preco * taxa / 100)}`;
    res.hidden = false;
  });
}

/* ===== Controle de caixa (banco de dados no localStorage) ===== */
const formCaixa = document.getElementById("formCaixa");
if (formCaixa) {
  const CHAVE = "caixaSimples.lancamentos";
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; } };
  const salvar = l => { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch (e) {} };
  let lancs = ler();

  function desenhar() {
    const ent = lancs.filter(l => l.tipo === "entrada").reduce((s, l) => s + l.valor, 0);
    const sai = lancs.filter(l => l.tipo === "saida").reduce((s, l) => s + l.valor, 0);
    const saldo = ent - sai;
    document.getElementById("totais").innerHTML =
      `<div>Entradas<b class="pos">${brl(ent)}</b></div><div>Saídas<b class="neg">${brl(sai)}</b></div><div>Saldo<b class="${saldo >= 0 ? "pos" : "neg"}">${brl(saldo)}</b></div>`;
    const ul = document.getElementById("lista");
    ul.innerHTML = lancs.length ? "" : "<li>Nenhum lançamento ainda.</li>";
    lancs.forEach(l => {
      const li = document.createElement("li");
      const t = document.createElement("span");
      t.textContent = `${l.data} · ${l.descricao}`;
      const v = document.createElement("span");
      v.className = l.tipo === "entrada" ? "pos" : "neg";
      v.textContent = (l.tipo === "entrada" ? "+ " : "- ") + brl(l.valor);
      const b = document.createElement("button");
      b.className = "x"; b.type = "button"; b.textContent = "Remover";
      b.setAttribute("aria-label", "Remover " + l.descricao);
      b.onclick = () => { lancs = lancs.filter(x => x.id !== l.id); salvar(lancs); desenhar(); };
      li.append(t, v, b); ul.appendChild(li);
    });
  }

  formCaixa.addEventListener("submit", e => {
    e.preventDefault();
    const erro = document.getElementById("erroCaixa");
    const descricao = document.getElementById("desc").value.trim();
    const valor = num("valor");
    if (descricao.length < 2) { erro.textContent = "Digite uma descrição."; return; }
    if (isNaN(valor) || valor <= 0) { erro.textContent = "Informe um valor maior que zero."; return; }
    erro.textContent = "";
    lancs.push({id: Date.now(), descricao, valor, tipo: document.getElementById("tipo").value, data: new Date().toLocaleDateString("pt-BR")});
    salvar(lancs); formCaixa.reset(); desenhar();
  });

  document.getElementById("limpar").addEventListener("click", () => {
    if (lancs.length && confirm("Apagar todos os lançamentos?")) { lancs = []; salvar(lancs); desenhar(); }
  });
  desenhar();
}
