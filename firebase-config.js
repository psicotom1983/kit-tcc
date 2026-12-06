/* Configuração do cadastro/licença. Enquanto apiKey estiver vazio, o Kit abre livre (sem cadastro). */
const FB_CONFIG = { apiKey: "", authDomain: "", projectId: "", appId: "" };
const LIC_CFG = {
  adminEmail: "",        // e-mail Google do dono (acessa o painel admin.html)
  diasTeste: 7,          // dias grátis a partir do cadastro
  diasOffline: 7,        // dias que o Kit funciona sem internet depois da última checagem
  preco: "",             // ex.: "R$ 29,90 por mês · R$ 299 por ano"
  pix: "",               // chave Pix para pagamento manual
  whatsapp: ""           // só números com DDI, ex.: 5527999999999 (para enviar o comprovante)
};
