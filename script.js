// Planos alimentares semanais para cada objetivo
const planos = {
  emagrecimento: {
    titulo: "Plano Semanal para Emagrecimento",
    dias: [
      { dia: "Segunda-feira", refeicoes: ["Café: Omelete de claras + chá verde", "Almoço: Frango grelhado + salada verde", "Jantar: Sopa de legumes"] },
      { dia: "Terça-feira", refeicoes: ["Café: Iogurte natural + frutas", "Almoço: Peixe assado + legumes cozidos", "Jantar: Salada de atum"] },
      { dia: "Quarta-feira", refeicoes: ["Café: Vitamina de banana com aveia", "Almoço: Carne magra + arroz integral + brócolis", "Jantar: Omelete de legumes"] },
      { dia: "Quinta-feira", refeicoes: ["Café: Tapioca com queijo branco", "Almoço: Frango grelhado + batata doce + salada", "Jantar: Sopa de abóbora"] },
      { dia: "Sexta-feira", refeicoes: ["Café: Pão integral + ovo mexido", "Almoço: Peixe grelhado + purê de mandioquinha", "Jantar: Salada de folhas + frango desfiado"] },
      { dia: "Sábado", refeicoes: ["Café: Panqueca de aveia", "Almoço: Carne magra + legumes assados", "Jantar: Omelete de espinafre"] },
      { dia: "Domingo", refeicoes: ["Café: Frutas variadas", "Almoço: Frango grelhado + arroz integral + salada", "Jantar: Sopa leve de legumes"] }
    ]
  },
  massa_magra: {
    titulo: "Plano Semanal para Ganho de Massa Magra",
    dias: [
      { dia: "Segunda-feira", refeicoes: ["Café: Ovos mexidos + pão integral", "Almoço: Frango grelhado + arroz integral + feijão", "Jantar: Carne magra + batata doce"] },
      { dia: "Terça-feira", refeicoes: ["Café: Vitamina de whey + banana", "Almoço: Peixe grelhado + purê de batata", "Jantar: Omelete de frango"] },
      { dia: "Quarta-feira", refeicoes: ["Café: Iogurte + granola", "Almoço: Carne vermelha magra + arroz + legumes", "Jantar: Frango desfiado + mandioca"] },
      { dia: "Quinta-feira", refeicoes: ["Café: Panqueca de aveia + mel", "Almoço: Frango grelhado + macarrão integral", "Jantar: Omelete de atum"] },
      { dia: "Sexta-feira", refeicoes: ["Café: Tapioca com ovo", "Almoço: Peixe assado + arroz integral + salada", "Jantar: Carne magra + batata"] },
      { dia: "Sábado", refeicoes: ["Café: Ovos mexidos + frutas", "Almoço: Frango grelhado + purê de batata doce", "Jantar: Omelete de legumes"] },
      { dia: "Domingo", refeicoes: ["Café: Vitamina de frutas + aveia", "Almoço: Carne magra + arroz + feijão", "Jantar: Sopa de legumes com frango"] }
    ]
  },
  massa_gordura: {
    titulo: "Plano Semanal para Ganho de Massa de Gordura",
    dias: [
      { dia: "Segunda-feira", refeicoes: ["Café: Pão francês com manteiga", "Almoço: Lasanha", "Jantar: Pizza"] },
      { dia: "Terça-feira", refeicoes: ["Café: Bolo + achocolatado", "Almoço: Feijoada", "Jantar: Hambúrguer"] },
      { dia: "Quarta-feira", refeicoes: ["Café: Croissant + suco", "Almoço: Macarronada", "Jantar: Batata frita + nuggets"] },
      { dia: "Quinta-feira", refeicoes: ["Café: Pão doce + leite", "Almoço: Strogonoff", "Jantar: Pastel"] },
      { dia: "Sexta-feira", refeicoes: ["Café: Waffle + mel", "Almoço: Churrasco", "Jantar: Pizza"] },
      { dia: "Sábado", refeicoes: ["Café: Donuts", "Almoço: Hambúrguer + batata frita", "Jantar: Lasanha"] },
      { dia: "Domingo", refeicoes: ["Café: Croissant + chocolate quente", "Almoço: Feijoada", "Jantar: Pizza"] }
    ]
  },
  vegetariano: {
    titulo: "Plano Semanal Vegetariano",
    dias: [
      { dia: "Segunda-feira", refeicoes: ["Café: Pão integral com pasta de grão-de-bico", "Almoço: Quibe de abóbora + salada verde", "Jantar: Sopa de legumes com tofu", "Sobremesa: Mousse de cacau com banana"] },
      { dia: "Terça-feira", refeicoes: ["Café: Iogurte vegetal + frutas", "Almoço: Omelete de espinafre + arroz integral", "Jantar: Salada de grão-de-bico", "Sobremesa: Gelatina sem açúcar"] },
      { dia: "Quarta-feira", refeicoes: ["Café: Vitamina de banana com aveia", "Almoço: Estrogonofe de cogumelos + batata palha", "Jantar: Torta de legumes", "Sobremesa: Maçã assada com canela"] },
      { dia: "Quinta-feira", refeicoes: ["Café: Tapioca com queijo branco vegetal", "Almoço: Moqueca de banana-da-terra + arroz", "Jantar: Sopa de lentilha", "Sobremesa: Pudim de chia com frutas vermelhas"] },
      { dia: "Sexta-feira", refeicoes: ["Café: Panqueca de aveia", "Almoço: Hambúrguer de lentilha + salada", "Jantar: Omelete de legumes", "Sobremesa: Salada de frutas"] },
      { dia: "Sábado", refeicoes: ["Café: Frutas variadas", "Almoço: Lasanha de berinjela", "Jantar: Quiche de espinafre", "Sobremesa: Sorvete de banana congelada"] },
      { dia: "Domingo", refeicoes: ["Café: Pão integral + geleia", "Almoço: Risoto de cogumelos", "Jantar: Sopa de abóbora com gengibre", "Sobremesa: Mousse de maracujá light"] }
    ]
  },
  lactose: {
    titulo: "Plano Semanal - Intolerância à Lactose",
    dias: [
      { dia: "Segunda-feira", refeicoes: ["Café: Pão sem lactose + geleia", "Almoço: Frango grelhado + arroz integral + salada", "Jantar: Sopa de legumes", "Sobremesa: Maçã assada com canela"] },
      { dia: "Terça-feira", refeicoes: ["Café: Vitamina de frutas com leite vegetal", "Almoço: Peixe assado + legumes cozidos", "Jantar: Omelete de legumes", "Sobremesa: Gelatina sem açúcar"] },
      { dia: "Quarta-feira", refeicoes: ["Café: Tapioca com pasta de grão-de-bico", "Almoço: Carne magra + batata doce + salada", "Jantar: Sopa de abóbora", "Sobremesa: Pudim de chia com manga"] },
      { dia: "Quinta-feira", refeicoes: ["Café: Pão sem lactose + ovo mexido", "Almoço: Frango grelhado + purê de mandioquinha", "Jantar: Salada de atum", "Sobremesa: Salada de frutas"] },
      { dia: "Sexta-feira", refeicoes: ["Café: Iogurte vegetal + frutas", "Almoço: Peixe grelhado + arroz integral + legumes", "Jantar: Omelete de espinafre", "Sobremesa: Mousse de cacau com banana"] },
      { dia: "Sábado", refeicoes: ["Café: Panqueca de aveia sem leite", "Almoço: Carne magra + legumes assados", "Jantar: Sopa de lentilha", "Sobremesa: Sorvete de banana congelada"] },
      { dia: "Domingo", refeicoes: ["Café: Frutas variadas", "Almoço: Frango grelhado + arroz integral + salada", "Jantar: Omelete de legumes", "Sobremesa: Mousse de maracujá light"] }
    ]
  },
  gluten: {
    titulo: "Plano Semanal - Intolerância ao Glúten",
    dias: [
      { dia: "Segunda-feira", refeicoes: ["Café: Tapioca com ovo mexido", "Almoço: Frango grelhado + arroz integral + salada", "Jantar: Sopa de legumes", "Sobremesa: Pudim de chia com frutas vermelhas"] },
      { dia: "Terça-feira", refeicoes: ["Café: Iogurte natural + frutas", "Almoço: Peixe assado + purê de batata", "Jantar: Omelete de legumes", "Sobremesa: Gelatina sem açúcar"] },
      { dia: "Quarta-feira", refeicoes: ["Café: Panqueca de aveia sem glúten", "Almoço: Carne magra + batata doce + salada", "Jantar: Sopa de abóbora", "Sobremesa: Maçã assada com canela"] },
      { dia: "Quinta-feira", refeicoes: ["Café: Frutas variadas", "Almoço: Frango grelhado + purê de mandioquinha", "Jantar: Salada de atum", "Sobremesa: Salada de frutas"] },
      { dia: "Sexta-feira", refeicoes: ["Café: Vitamina de frutas + leite vegetal", "Almoço: Peixe grelhado + arroz integral + legumes", "Jantar: Omelete de espinafre", "Sobremesa: Mousse de cacau com banana"] },
      { dia: "Sábado", refeicoes: ["Café: Pão sem glúten + geleia", "Almoço: Carne magra + legumes assados", "Jantar: Sopa de lentilha", "Sobremesa: Sorvete de banana congelada"] },
      { dia: "Domingo", refeicoes: ["Café: Iogurte vegetal + frutas", "Almoço: Frango grelhado + arroz integral + salada", "Jantar: Omelete de legumes", "Sobremesa: Mousse de maracujá light"] }
    ]
  }
};

function selecionarObjetivo(objetivo) {
  document.getElementById('intro').style.display = 'none';
  document.getElementById('plano').style.display = 'block';
  const plano = planos[objetivo];
  document.getElementById('titulo-plano').textContent = plano.titulo;
  const planoSemanal = document.getElementById('plano-semanal');
  planoSemanal.innerHTML = plano.dias.map(dia =>
    `<strong>${dia.dia}:</strong><ul>${dia.refeicoes.map(ref => `<li>${ref}</li>`).join('')}</ul>`
  ).join('');
}

function voltar() {
  document.getElementById('plano').style.display = 'none';
  document.getElementById('intro').style.display = 'block';
}
