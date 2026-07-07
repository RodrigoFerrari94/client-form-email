import { useState } from "react";
import ProgressSteps from "./components/ProgressSteps";
import { formSteps } from "./constants/formSteps";
import StepNavigation from "./components/StepNavigation";
import { sendAnamnesisEmail } from "./services/emailService";
import "./App.css";

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    nome: "",
    nascimento: "",
    sexo: "",
    altura: "",
    peso: "",
    telefone: "",
    emailPaciente: "",
    profissao: "",

    condicoes: [],
    outrasCondicoes: "",
    medicamentos: "",
    alergias: "",
    cirurgias: "",
    intolerancia: "",
    gestante: "",
    historico: "",

    refeicoesPorDia: "",
    ondeCome: "",
    horarios: "",
    gosta: "",
    naoGosta: "",
    lanches: "",
    agua: "",
    alcool: "",
    apetite: "",
    emocional: "",
    refri: "",
    velocidade: "",

    atividadeFisica: "",
    qualAtividade: "",
    duracaoAtividade: "",
    sono: "",
    qualidadeSono: "",
    estresse: "5",
    intestino: "",
    sintomas: [],
    suplementacao: "",

    objetivo: "",
    objetivoDetalhe: "",
    acompanhamentoNutricional: "",
    expectativa: "",
    observacoes: "",
  });

  const totalSteps = formSteps.length;

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleBirthDateChange(event) {
    const onlyNumbers = event.target.value.replace(/\D/g, "");
    const limitedNumbers = onlyNumbers.slice(0, 8);

    let formattedDate = limitedNumbers;

    if (limitedNumbers.length > 2) {
      formattedDate = `${limitedNumbers.slice(0, 2)}/${limitedNumbers.slice(2)}`;
    }

    if (limitedNumbers.length > 4) {
      formattedDate = `${limitedNumbers.slice(0, 2)}/${limitedNumbers.slice(
        2,
        4,
      )}/${limitedNumbers.slice(4)}`;
    }

    setFormData((currentData) => ({
      ...currentData,
      nascimento: formattedDate,
    }));
  }

  function isValidBirthDate(dateString) {
    const datePattern = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!datePattern.test(dateString)) {
      return false;
    }

    const [day, month, year] = dateString.split("/").map(Number);

    if (day < 1 || day > 31) {
      return false;
    }

    if (month < 1 || month > 12) {
      return false;
    }

    if (year < 1900 || year > new Date().getFullYear()) {
      return false;
    }

    const date = new Date(year, month - 1, day);

    const isRealDate =
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;

    return isRealDate;
  }

  function validateStepOne() {
    if (!formData.nome.trim()) {
      alert("Preencha o nome completo.");
      return false;
    }

    if (!formData.nascimento.trim()) {
      alert("Preencha a data de nascimento.");
      return false;
    }

    if (!isValidBirthDate(formData.nascimento)) {
      alert("Digite uma data de nascimento válida no formato dd/mm/aaaa.");
      return false;
    }

    if (!formData.sexo.trim()) {
      alert("Selecione o sexo biológico.");
      return false;
    }

    if (!formData.altura.trim()) {
      alert("Preencha a altura.");
      return false;
    }

    if (!formData.peso.trim()) {
      alert("Preencha o peso atual.");
      return false;
    }

    if (!formData.emailPaciente.trim()) {
      alert("Preencha o e-mail.");
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.emailPaciente)) {
      alert("Digite um e-mail válido.");
      return false;
    }

    return true;
  }

  async function goNext() {
    if (currentStep === 0 && !validateStepOne()) {
      return;
    }

    if (currentStep < totalSteps - 1) {
      setCurrentStep((step) => step + 1);

      setTimeout(() => {
        scrollToTop();
      }, 0);

      return;
    }

    try {
      setIsSending(true);

      await sendAnamnesisEmail(formData);

      setIsSubmitted(true);

      setTimeout(() => {
        scrollToTop();
      }, 0);
    } catch (error) {
      console.error(error);
      alert("Erro ao enviar anamnese. Verifique o console.");
    } finally {
      setIsSending(false);
    }
  }

  function goBack() {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);

      setTimeout(() => {
        scrollToTop();
      }, 0);
    }
  }

  function handlePillSelect(fieldName, value) {
    setFormData((currentData) => ({
      ...currentData,
      [fieldName]: value,
    }));
  }

  function handleCheckboxChange(event, fieldName) {
    const { value, checked } = event.target;

    setFormData((currentData) => {
      const currentValues = currentData[fieldName];

      const updatedValues = checked
        ? [...currentValues, value]
        : currentValues.filter((item) => item !== value);

      return {
        ...currentData,
        [fieldName]: updatedValues,
      };
    });
  }

  function renderStepContent() {
    if (currentStep === 0) {
      return (
        <div className="step-panel active">
          <div className="section-eyebrow">Etapa 1 de 5</div>
          <h2 className="section-title">Olá! Vamos nos conhecer</h2>
          <p className="section-sub">
            Comece com suas informações básicas. Prometo que é rapidinho. 😊
          </p>

          <div className="field">
            <label htmlFor="nome">
              Nome completo <span className="req">*</span>
            </label>
            <input
              id="nome"
              name="nome"
              type="text"
              placeholder="Como prefere ser chamado(a)?"
              value={formData.nome}
              onChange={handleChange}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="nascimento">
                Data de nascimento <span className="req">*</span>
              </label>
              <input
                id="nascimento"
                name="nascimento"
                type="text"
                inputMode="numeric"
                placeholder="dd/mm/aaaa"
                maxLength="10"
                value={formData.nascimento}
                onChange={handleBirthDateChange}
              />
            </div>

            <div className="field">
              <label htmlFor="sexo">
                Sexo biológico <span className="req">*</span>
              </label>
              <select
                id="sexo"
                name="sexo"
                value={formData.sexo}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Feminino">Feminino</option>
                <option value="Masculino">Masculino</option>
                <option value="Prefiro não informar">
                  Prefiro não informar
                </option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="altura">
                Altura cm <span className="req">*</span>
              </label>
              <input
                id="altura"
                name="altura"
                type="number"
                placeholder="Ex: 165"
                min="100"
                max="220"
                value={formData.altura}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="peso">
                Peso atual kg <span className="req">*</span>
              </label>
              <input
                id="peso"
                name="peso"
                type="number"
                placeholder="Ex: 68.5"
                step="0.1"
                min="20"
                max="300"
                value={formData.peso}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="telefone">WhatsApp / Telefone</label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                placeholder="(11) 99999-9999"
                value={formData.telefone}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="emailPaciente">
                E-mail <span className="req">*</span>
              </label>
              <input
                id="emailPaciente"
                name="emailPaciente"
                type="email"
                placeholder="voce@email.com"
                value={formData.emailPaciente}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="profissao">Profissão / Ocupação</label>
            <input
              id="profissao"
              name="profissao"
              type="text"
              placeholder="Ex: professora, analista, estudante..."
              value={formData.profissao}
              onChange={handleChange}
            />
          </div>
        </div>
      );
    }

    if (currentStep === 1) {
      return (
        <div className="step-panel active">
          <div className="section-eyebrow">Etapa 2 de 5</div>
          <h2 className="section-title">Histórico de saúde</h2>
          <p className="section-sub">
            Essas informações garantem um plano seguro e personalizado para
            você.
          </p>

          <div className="field">
            <label>Condições médicas diagnosticadas</label>

            <div className="check-list">
              {[
                "Diabetes tipo 1",
                "Diabetes tipo 2",
                "Hipertensão",
                "Hipotireoidismo",
                "Hipertireoidismo",
                "SOP",
                "Doença cardiovascular",
                "Nenhuma",
              ].map((condition) => (
                <label className="check-item" key={condition}>
                  <input
                    type="checkbox"
                    value={condition}
                    checked={formData.condicoes.includes(condition)}
                    onChange={(event) =>
                      handleCheckboxChange(event, "condicoes")
                    }
                  />
                  {condition}
                </label>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="outrasCondicoes">
              Outras condições não listadas
            </label>
            <input
              id="outrasCondicoes"
              name="outrasCondicoes"
              type="text"
              placeholder="Descreva se houver..."
              value={formData.outrasCondicoes}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="medicamentos">Medicamentos em uso</label>
            <textarea
              id="medicamentos"
              name="medicamentos"
              placeholder="Ex: metformina 500mg, levotiroxina, anticoncepcional..."
              value={formData.medicamentos}
              onChange={handleChange}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="alergias">Alergia alimentar</label>
              <input
                id="alergias"
                name="alergias"
                type="text"
                placeholder="Ex: amendoim, ovo... ou Nenhuma"
                value={formData.alergias}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="cirurgias">Cirurgias relevantes</label>
              <input
                id="cirurgias"
                name="cirurgias"
                type="text"
                placeholder="Ex: bariátrica... ou Nenhuma"
                value={formData.cirurgias}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label>Intolerância alimentar</label>

            <div className="pill-group">
              {[
                "Nenhuma",
                "Lactose",
                "Glúten",
                "Lactose e Glúten",
                "Outra",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    formData.intolerancia === option ? "pill selected" : "pill"
                  }
                  onClick={() => handlePillSelect("intolerancia", option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Gestante ou amamentando?</label>

            <div className="pill-group">
              {["Não", "Gestante", "Amamentando", "Não se aplica"].map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      formData.gestante === option ? "pill selected" : "pill"
                    }
                    onClick={() => handlePillSelect("gestante", option)}
                  >
                    {option}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="field">
            <label htmlFor="historico">Histórico familiar relevante</label>
            <input
              id="historico"
              name="historico"
              type="text"
              placeholder="Ex: diabetes, hipertensão, câncer... na família"
              value={formData.historico}
              onChange={handleChange}
            />
          </div>
        </div>
      );
    }

    if (currentStep === 2) {
      return (
        <div className="step-panel active">
          <div className="section-eyebrow">Etapa 3 de 5</div>
          <h2 className="section-title">Seus hábitos alimentares</h2>
          <p className="section-sub">
            Sem julgamentos! Quanto mais honesto(a), melhor ficará o seu plano.
            🍽️
          </p>

          <div className="field-row">
            <div className="field">
              <label htmlFor="refeicoesPorDia">Refeições por dia</label>
              <select
                id="refeicoesPorDia"
                name="refeicoesPorDia"
                value={formData.refeicoesPorDia}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="1 a 2">1 a 2</option>
                <option value="3">3</option>
                <option value="4 a 5">4 a 5</option>
                <option value="6 ou mais">6 ou mais</option>
                <option value="Irregular, sem horário fixo">
                  Irregular, sem horário fixo
                </option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="ondeCome">Onde costuma comer</label>
              <select
                id="ondeCome"
                name="ondeCome"
                value={formData.ondeCome}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Em casa">Em casa</option>
                <option value="No trabalho / escola">
                  No trabalho / escola
                </option>
                <option value="Restaurantes / delivery">
                  Restaurantes / delivery
                </option>
                <option value="Misto">Misto</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="horarios">Horários aproximados das refeições</label>
            <input
              id="horarios"
              name="horarios"
              type="text"
              placeholder="Ex: café 7h, almoço 12h, jantar 19h..."
              value={formData.horarios}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="gosta">Alimentos que você mais gosta ❤️</label>
            <textarea
              id="gosta"
              name="gosta"
              placeholder="Liste seus preferidos: frutas, carnes, massas, doces... tudo vale!"
              value={formData.gosta}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="naoGosta">
              Alimentos que não gosta ou não come
            </label>
            <textarea
              id="naoGosta"
              name="naoGosta"
              placeholder="Seja honesto(a)! Não vou colocar no plano nada que você não goste 😄"
              value={formData.naoGosta}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="lanches">
              O que costuma beliscar entre as refeições?
            </label>
            <input
              id="lanches"
              name="lanches"
              type="text"
              placeholder="Ex: fruta, bolacha, castanhas... ou não costumo beliscar"
              value={formData.lanches}
              onChange={handleChange}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="agua">Consumo de água litros/dia</label>
              <select
                id="agua"
                name="agua"
                value={formData.agua}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Menos de 1L">Menos de 1L</option>
                <option value="1 a 1,5L">1 a 1,5L</option>
                <option value="1,5 a 2L">1,5 a 2L</option>
                <option value="2 a 3L">2 a 3L</option>
                <option value="Mais de 3L">Mais de 3L</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="alcool">Bebidas alcoólicas</label>
              <select
                id="alcool"
                name="alcool"
                value={formData.alcool}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Não consumo">Não consumo</option>
                <option value="Raramente">Raramente</option>
                <option value="Fins de semana">Fins de semana</option>
                <option value="2-3x por semana">2-3x por semana</option>
                <option value="Diariamente">Diariamente</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label>Apetite geral</label>

            <div className="pill-group">
              {[
                "Muito reduzido",
                "Reduzido",
                "Normal",
                "Aumentado",
                "Compulsivo",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    formData.apetite === option ? "pill selected" : "pill"
                  }
                  onClick={() => handlePillSelect("apetite", option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Come por ansiedade / estresse / emoções?</label>

            <div className="pill-group">
              {["Não", "Raramente", "Às vezes", "Com frequência", "Sempre"].map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      formData.emocional === option ? "pill selected" : "pill"
                    }
                    onClick={() => handlePillSelect("emocional", option)}
                  >
                    {option}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="refri">
                Refrigerantes / sucos industrializados
              </label>
              <select
                id="refri"
                name="refri"
                value={formData.refri}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Não consumo">Não consumo</option>
                <option value="Raramente">Raramente</option>
                <option value="Alguns dias por semana">
                  Alguns dias por semana
                </option>
                <option value="Todos os dias">Todos os dias</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="velocidade">Velocidade ao comer</label>
              <select
                id="velocidade"
                name="velocidade"
                value={formData.velocidade}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Muito rápido">Muito rápido</option>
                <option value="Rápido">Rápido</option>
                <option value="Moderado">Moderado</option>
                <option value="Devagar">Devagar</option>
              </select>
            </div>
          </div>
        </div>
      );
    }

    if (currentStep === 3) {
      return (
        <div className="step-panel active">
          <div className="section-eyebrow">Etapa 4 de 5</div>
          <h2 className="section-title">Rotina e estilo de vida</h2>
          <p className="section-sub">
            O plano precisa caber na sua rotina real — não numa versão
            idealizada dela. 💪
          </p>

          <div className="field">
            <label>Pratica atividade física?</label>

            <div className="pill-group">
              {[
                "Não pratico",
                "1-2x por semana",
                "3-4x por semana",
                "5x ou mais por semana",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    formData.atividadeFisica === option
                      ? "pill selected"
                      : "pill"
                  }
                  onClick={() => handlePillSelect("atividadeFisica", option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="qualAtividade">Qual(is) atividade(s)?</label>
              <input
                id="qualAtividade"
                name="qualAtividade"
                type="text"
                placeholder="Ex: musculação, caminhada, pilates..."
                value={formData.qualAtividade}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="duracaoAtividade">Duração por sessão</label>
              <select
                id="duracaoAtividade"
                name="duracaoAtividade"
                value={formData.duracaoAtividade}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Não pratico">Não pratico</option>
                <option value="Menos de 30 min">Menos de 30 min</option>
                <option value="30 a 45 min">30 a 45 min</option>
                <option value="45 a 60 min">45 a 60 min</option>
                <option value="Mais de 60 min">Mais de 60 min</option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="sono">Horas de sono por noite</label>
              <select
                id="sono"
                name="sono"
                value={formData.sono}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Menos de 5h">Menos de 5h</option>
                <option value="5 a 6h">5 a 6h</option>
                <option value="6 a 7h">6 a 7h</option>
                <option value="7 a 8h">7 a 8h</option>
                <option value="Mais de 8h">Mais de 8h</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="qualidadeSono">Qualidade do sono</label>
              <select
                id="qualidadeSono"
                name="qualidadeSono"
                value={formData.qualidadeSono}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                <option value="Muito ruim">Muito ruim</option>
                <option value="Ruim">Ruim</option>
                <option value="Regular">Regular</option>
                <option value="Boa">Boa</option>
                <option value="Excelente">Excelente</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="estresse">Nível de estresse no dia a dia</label>

            <div className="range-wrap">
              <div className="range-row">
                <input
                  id="estresse"
                  name="estresse"
                  type="range"
                  min="1"
                  max="10"
                  value={formData.estresse}
                  onChange={handleChange}
                />

                <div className="range-val">{formData.estresse}</div>
              </div>

              <div className="range-labels">
                <span>Nenhum</span>
                <span>Moderado</span>
                <span>Muito alto</span>
              </div>
            </div>
          </div>

          <div className="field">
            <label>Funcionamento intestinal</label>

            <div className="pill-group">
              {[
                "Regular (1x/dia)",
                "Constipado (menos de 3x/semana)",
                "Diarreia frequente",
                "Alternado",
                "Irregular",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    formData.intestino === option ? "pill selected" : "pill"
                  }
                  onClick={() => handlePillSelect("intestino", option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Sintomas digestivos frequentes</label>

            <div className="check-list">
              {[
                "Gases / Flatulência",
                "Inchaço abdominal",
                "Refluxo / Azia",
                "Náuseas",
                "Nenhum",
              ].map((symptom) => (
                <label className="check-item" key={symptom}>
                  <input
                    type="checkbox"
                    value={symptom}
                    checked={formData.sintomas.includes(symptom)}
                    onChange={(event) =>
                      handleCheckboxChange(event, "sintomas")
                    }
                  />
                  {symptom}
                </label>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="suplementacao">Suplementação atual</label>
            <input
              id="suplementacao"
              name="suplementacao"
              type="text"
              placeholder="Ex: whey, creatina, vitamina D, ômega 3... ou Não uso"
              value={formData.suplementacao}
              onChange={handleChange}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="step-panel active">
        <div className="section-eyebrow">Etapa 5 de 5</div>
        <h2 className="section-title">Objetivos e expectativas</h2>
        <p className="section-sub">
          Estamos quase lá! Me conta o que você quer conquistar. 🌱
        </p>

        <div className="field">
          <label>Objetivo principal</label>

          <div className="pill-group">
            {[
              "Emagrecer",
              "Ganhar massa muscular",
              "Saúde geral",
              "Controlar condição médica",
              "Mais energia e disposição",
              "Estética",
              "Performance esportiva",
            ].map((option) => (
              <button
                key={option}
                type="button"
                className={
                  formData.objetivo === option ? "pill selected" : "pill"
                }
                onClick={() => handlePillSelect("objetivo", option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="objetivoDetalhe">Detalhe seu objetivo</label>
          <textarea
            id="objetivoDetalhe"
            name="objetivoDetalhe"
            placeholder="Ex: quero perder 10kg, tenho casamento em março, quero ter mais energia no trabalho..."
            value={formData.objetivoDetalhe}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Já fez acompanhamento nutricional antes?</label>

          <div className="pill-group">
            {[
              "Não, é minha primeira vez",
              "Sim, mas parei",
              "Sim, faço regularmente",
            ].map((option) => (
              <button
                key={option}
                type="button"
                className={
                  formData.acompanhamentoNutricional === option
                    ? "pill selected"
                    : "pill"
                }
                onClick={() =>
                  handlePillSelect("acompanhamentoNutricional", option)
                }
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="expectativa">
            O que espera desse acompanhamento?
          </label>
          <textarea
            id="expectativa"
            name="expectativa"
            placeholder="Compartilhe suas expectativas, medos, o que for importante pra você..."
            value={formData.expectativa}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="observacoes">Observações adicionais</label>
          <textarea
            id="observacoes"
            name="observacoes"
            placeholder="Acrescente qualquer informação que achar relevante..."
            value={formData.observacoes}
            onChange={handleChange}
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="hero">
        <svg
          className="hero-leaf"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          fill="white"
        >
          <path d="M100 20 C60 20 20 60 20 100 C20 140 60 180 100 180 C140 180 180 140 180 100 C180 60 140 20 100 20Z" />
          <path
            d="M100 20 L100 180"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M100 60 L140 90 M100 90 L140 110 M100 110 L130 130"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
          />
        </svg>

        <svg
          className="hero-leaf2"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          fill="white"
        >
          <path d="M100 20 C60 20 20 60 20 100 C20 140 60 180 100 180 C140 180 180 140 180 100 C180 60 140 20 100 20Z" />
        </svg>

        <div className="hero-icon">🌿</div>
        <h1>Anamnese Nutricional</h1>
        <p>
          Vamos te conhecer de verdade — para criar um plano que caiba na sua
          vida e nos seus gostos.
        </p>
      </header>

      <main className="card-wrap">
        <section className="card">
          {isSubmitted ? (
  <div className="success-screen show">
    <div className="success-icon">🌿</div>
    <h2>Anamnese enviada!</h2>
    <p>
      Obrigado(a) por compartilhar essas informações. Em breve entraremos em
      contato para dar continuidade ao seu acompanhamento.
    </p>
  </div>
) : (
  <>
    <ProgressSteps currentStep={currentStep} />

    <form>
      <div className="form-body">{renderStepContent()}</div>

      <StepNavigation
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={goBack}
        onNext={goNext}
        isSending={isSending}
      />
    </form>
  </>
)}
        </section>
      </main>

      <footer>
        Formulário de anamnese nutricional · Todas as informações são tratadas
        com sigilo.
      </footer>
    </>
  );
}
