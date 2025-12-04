import { configureLemonSqueezy } from "@/lib/lemon";
import { listProducts } from "@lemonsqueezy/lemonsqueezy.js";
import LojaVisual from "./components/LojaVisual"; // Importa o visual que criamos

export default async function Home() {
  // 1. Configura a loja no servidor (seguro)
  try {
    configureLemonSqueezy();
  } catch (error) {}

  const storeId = process.env.LEMONSQUEEZY_STORE_ID;
  
  // 2. Busca os dados
  const { data } = await listProducts({ filter: { storeId } });
  const products = data?.data ?? [];

  // 3. Manda os dados para o componente visual
  return <LojaVisual products={products} />;
}