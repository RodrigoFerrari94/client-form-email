function formatValue(value) {
  if (!value) {
    return "Não informado";
  }

  if (Array.isArray(value)) {
    return value.length > 0 ? value.join(", ") : "Nenhum";
  }

  return value;
}

function calculateBMI(height, weight) {
  const heightInMeters = Number(height) / 100;
  const weightInKg = Number(weight);

  if (!heightInMeters || !weightInKg) {
    return "Não calculado";
  }

  const bmi = weightInKg / (heightInMeters * heightInMeters);

  let classification;

  if (bmi < 18.5) classification = "Abaixo do peso";
  else if (bmi < 25) classification = "Peso normal";
  else if (bmi < 30) classification = "Sobrepeso";
  else if (bmi < 35) classification = "Obesidade grau I";
  else if (bmi < 40) classification = "Obesidade grau II";
  else classification = "Obesidade grau III";

  return `${bmi.toFixed(1)} kg/m² — ${classification}`;
}

export function generateSummary(formData) {
  const today = new Date().toLocaleDateString("pt-BR");

  return `
══════════════════════════════════════════
🌿 ANAMNESE NUTRICIONAL
Data: ${today}
══════════════════════════════════════════

▌ IDENTIFICAÇÃO PESSOAL
Nome: ${formatValue(formData.nome)}
Nascimento: ${formatValue(formData.nascimento)}
Sexo biológico: ${formatValue(formData.sexo)}
Altura: ${formatValue(formData.altura)} cm
Peso atual: ${formatValue(formData.peso)} kg
IMC estimado: ${calculateBMI(formData.altura, formData.peso)}
Telefone / WhatsApp: ${formatValue(formData.telefone)}
E-mail: ${formatValue(formData.emailPaciente)}
Profissão: ${formatValue(formData.profissao)}

▌ HISTÓRICO DE SAÚDE
Condições médicas: ${formatValue(formData.condicoes)}
Outras condições: ${formatValue(formData.outrasCondicoes)}
Medicamentos: ${formatValue(formData.medicamentos)}
Alergias alimentares: ${formatValue(formData.alergias)}
Intolerância: ${formatValue(formData.intolerancia)}
Cirurgias: ${formatValue(formData.cirurgias)}
Gestante / Amamentando: ${formatValue(formData.gestante)}
Histórico familiar: ${formatValue(formData.historico)}

▌ HÁBITOS ALIMENTARES
Refeições por dia: ${formatValue(formData.refeicoesPorDia)}
Onde costuma comer: ${formatValue(formData.ondeCome)}
Horários das refeições: ${formatValue(formData.horarios)}
Alimentos que gosta: ${formatValue(formData.gosta)}
Alimentos que não gosta: ${formatValue(formData.naoGosta)}
Lanches / beliscos: ${formatValue(formData.lanches)}
Consumo de água: ${formatValue(formData.agua)}
Bebidas alcoólicas: ${formatValue(formData.alcool)}
Refrigerantes / sucos: ${formatValue(formData.refri)}
Velocidade ao comer: ${formatValue(formData.velocidade)}
Apetite geral: ${formatValue(formData.apetite)}
Comer emocional: ${formatValue(formData.emocional)}

▌ ROTINA E ESTILO DE VIDA
Atividade física: ${formatValue(formData.atividadeFisica)}
Qual atividade: ${formatValue(formData.qualAtividade)}
Duração por sessão: ${formatValue(formData.duracaoAtividade)}
Horas de sono: ${formatValue(formData.sono)}
Qualidade do sono: ${formatValue(formData.qualidadeSono)}
Nível de estresse: ${formatValue(formData.estresse)}/10
Funcionamento intestinal: ${formatValue(formData.intestino)}
Sintomas digestivos: ${formatValue(formData.sintomas)}
Suplementação: ${formatValue(formData.suplementacao)}

▌ OBJETIVOS E EXPECTATIVAS
Objetivo principal: ${formatValue(formData.objetivo)}
Detalhes do objetivo: ${formatValue(formData.objetivoDetalhe)}
Acompanhamento nutricional anterior: ${formatValue(
    formData.acompanhamentoNutricional,
  )}
Expectativas: ${formatValue(formData.expectativa)}
Observações adicionais: ${formatValue(formData.observacoes)}

══════════════════════════════════════════
  `.trim();
}
