import { lemonSqueezySetup } from "@lemonsqueezy/lemonsqueezy.js";

export const configureLemonSqueezy = () => {
  const apiKey = process.env.LEMONSQUEEZY_API_KEY;

  if (!apiKey) {
    console.error("ERRO: API Key não encontrada no .env.local!");
    throw new Error("LEMONSQUEEZY_API_KEY não definida");
  }

  /* AQUI ESTAVA O ERRO: Agora está com S maiúsculo */
  lemonSqueezySetup({ apiKey });
};