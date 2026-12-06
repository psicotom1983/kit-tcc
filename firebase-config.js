/* Configuração do cadastro/licença. Enquanto apiKey estiver vazio, o Kit abre livre (sem cadastro). */
const FB_CONFIG = { apiKey: "AIzaSyC47bYz1wDATZm5QXJJJexJ2dxBuT0tZlk", authDomain: "kittccbytoum.firebaseapp.com", projectId: "kittccbytoum", appId: "1:218860854781:web:3ea0dece0071a4fcf50d94" };
const LIC_CFG = {
  adminEmail: "rhustontozzi@gmail.com",        // e-mail Google do dono (acessa o painel admin.html)
  diasTeste: 7,          // dias grátis a partir do cadastro
  diasOffline: 7,        // dias que o Kit funciona sem internet depois da última checagem
  preco: "Mensal R$ 21,00 (R$ 24,00 se atrasar) · Trimestral R$ 54,00 (R$ 18,00/mês) · Semestral R$ 90,00 (R$ 15,00/mês). Pagou no dia x, vale até o dia x do mês seguinte; pagando até o vencimento vale o preço com desconto.",             // ex.: "R$ 29,90 por mês · R$ 299 por ano"
  pix: "+5527995732330",               // chave Pix para pagamento manual
  whatsapp: "5527995732330"           // só números com DDI, ex.: 5527999999999 (para enviar o comprovante)
};
