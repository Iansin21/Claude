export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Esto es asesoria financiera profesional?",
    answer:
      "No. Es una herramienta educativa para organizar tu dinero y priorizar pagos durante una semana. No sustituye asesoria financiera, legal, psicologica o medica profesional.",
  },
  {
    question: "Se conecta a mi banco?",
    answer:
      "No. Nunca pedimos acceso a tu banco, ni contrasenas, ni datos fiscales. Tu escribes los montos manualmente y el plan se genera en tu navegador.",
  },
  {
    question: "Tengo que crear una cuenta?",
    answer:
      "No. Puedes obtener tu plan de 7 dias sin registrarte ni iniciar sesion. Dejar tu correo o WhatsApp es totalmente opcional.",
  },
  {
    question: "Que datos guardan?",
    answer:
      "Por defecto, nada se envia a un servidor: tus datos viven solo en tu navegador durante la sesion. Si decides dejar tu contacto para recordatorios, guardamos unicamente nombre, correo o telefono y la fecha.",
  },
  {
    question: "Cuanto tarda?",
    answer:
      "Menos de 5 minutos. Respondes unas preguntas simples y recibes tu diagnostico, tu presupuesto diario y tu plan.",
  },
  {
    question: "Me van a decir que deje de pagar mis deudas?",
    answer:
      "No. No te decimos que dejes de pagar nada. Te ayudamos a ordenar que conviene atender primero y, si algo no alcanza, a considerar contactar a tu acreedor.",
  },
  {
    question: "Para que sirve la version premium?",
    answer:
      "Es un pago unico opcional que amplia el plan a 30 dias, agrega un PDF mas detallado, checklist de deudas, una tabla mensual simple y una guia basica para reducir gastos.",
  },
  {
    question: "Estoy en una crisis emocional, esto me ayuda?",
    answer:
      "Esta herramienta no atiende emergencias emocionales. Si estas en crisis, por favor busca apoyo inmediato con una persona de confianza, servicios de emergencia de tu localidad o una linea de ayuda profesional.",
  },
];
