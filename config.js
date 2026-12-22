/* TEXTOS DO CHECKLIST — edite aqui para atualizar todos os aparelhos.
   Cada card tem: t = título | i = lista de tópicos (aceita <strong>negrito</strong>).
   q = itens do "checklist rápido". Veja o README. */
window.WF_CONFIG = {
  "c": [
    {
      "t": "Informar o km da rota (ida e volta)",
      "i": [
        "<strong>KM Inicial do dia</strong>",
        "<strong>Deslocamento de VOLTA lançado</strong>: cliente → base (ou próxima OS) — ajustar sempre ao finalizar.",
        "<strong>Primeira OS do dia (1ª OS / rota):</strong>",
        "<strong>Km Final do dia</strong>"
      ]
    },
    {
      "t": "Lançar o custo de equipamento",
      "i": [
        "<strong>Todo equipamento usado</strong> (ONU, roteador, cabo, conector etc.) lançado na OS com <strong>quantidade</strong>.",
        "<strong>Equipamento retirado</strong> do cliente (recolhimento) registrado separadamente do instalado.",
        "Sem equipamento? Informar <em>\"Sem material usado\"</em>."
      ]
    },
    {
      "t": "Fechamento do dia (gráfico de margem entre dias)",
      "i": [
        "<strong>Todas as OS do dia finalizadas</strong> com os custos acima lançados <strong>no mesmo dia</strong>.",
        "<strong>Apontamento de frota do dia</strong> feito: veículo, condutor, km inicial, km final real e horários.",
        "<strong>Nenhuma OS pendente</strong> sem rota, equipamento ou HH antes de encerrar o expediente."
      ]
    }
  ],
  "q": [
    "Km da rota (ida)",
    "Km do deslocamento de volta",
    "1ª OS: saída da base incluída",
    "Equipamentos com quantidade e custo",
    "HH de cada colaborador",
    "Custo/hora do colaborador ok",
    "Técnico responsável correto",
    "Frota do dia apontada"
  ]
};
