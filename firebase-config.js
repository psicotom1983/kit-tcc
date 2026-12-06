/* Configuração do cadastro/licença. Enquanto apiKey estiver vazio, o Kit abre livre (sem cadastro). */
const FB_CONFIG = { apiKey: "AIzaSyC47bYz1wDATZm5QXJJJexJ2dxBuT0tZlk", authDomain: "kittccbytoum.firebaseapp.com", projectId: "kittccbytoum", appId: "1:218860854781:web:3ea0dece0071a4fcf50d94" };
const LIC_CFG = {
  adminEmail: "rhustontozzi@gmail.com",        // e-mail Google do dono (acessa o painel admin.html)
  diasTeste: 7,          // dias grátis a partir do cadastro
  diasOffline: 7,        // dias que o Kit funciona sem internet depois da última checagem
  preco: "Mensal R$ 24,00 · Trimestral R$ 54,00 · Semestral R$ 90,00",
  planos: [
    ["Plano mensal", "R$ 24,00", "sem desconto. Pagando até o dia correspondente do próximo mês, fica R$ 21,00 (com desconto)."],
    ["Plano trimestral", "R$ 54,00 no total", "R$ 18,00 por mês · pago de uma vez"],
    ["Plano semestral", "R$ 90,00 no total", "R$ 15,00 por mês · pago de uma vez"]
  ],
  pix: "+5527995732330",               // chave Pix para pagamento manual
  whatsapp: "5527995732330"           // só números com DDI, ex.: 5527999999999 (para enviar o comprovante)
};
