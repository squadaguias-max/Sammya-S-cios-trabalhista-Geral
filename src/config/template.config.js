export const templateConfig = {
  brand: {
    name: "Nogueira de Sá",
    descriptor: "Advogados",
    lawyer: "Nogueira de Sá Advogados",
    oab: "Enviar depois",
  },
  contact: {
    whatsapp: "558530550907",
    phone: "558530550907",
    phoneLabel: "(85) 3055-0907",
    email: "nogueiradesa.advogados@gmail.com",
    instagram: "@nogueiradesaadvogados",
    instagramUrl: "https://www.instagram.com/nogueiradesaadvogados/",
  },
  office: {
    address: "Rua Coronel Manuel Jesuíno, 307",
    district: "Fortaleza - CE · CEP 60.175-270",
    mapsQuery: "Rua Coronel Manuel Jesuíno, 307, Fortaleza, CE, 60175-270",
  },
};

export const contactAnchor = "#contato";

export function whatsappUrl(message = "Olá! Gostaria de analisar uma situação trabalhista.") {
  return `https://wa.me/${templateConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
