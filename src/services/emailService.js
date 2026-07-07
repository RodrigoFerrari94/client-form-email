import emailjs from "@emailjs/browser";
import { generateSummary } from "../utils/generateSummary";

export async function sendAnamnesisEmail(formData) {
  const summary = generateSummary(formData);

  const templateParams = {
    nome: formData.nome,
    telefone: formData.telefone,
    emailPaciente: formData.emailPaciente,
    peso: formData.peso,
    summary,
  };

  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    templateParams,
    {
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    },
  );
}
