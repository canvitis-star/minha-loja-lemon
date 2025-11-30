import { configureLemonSqueezy } from "@/lib/lemon";
import { listProducts } from "@lemonsqueezy/lemonsqueezy.js";

export default async function Home() {
  // 1. Configura
  try {
    configureLemonSqueezy();
  } catch (error) {
    return <div className="p-10 text-red-600">Erro: Verifique o arquivo lib/lemon.ts</div>;
  }

  // 2. Verifica ID
  const storeId = process.env.LEMONSQUEEZY_STORE_ID;
  if (!storeId) {
    return <div className="p-10 text-red-600">Erro: Falta o ID da Loja no .env.local</div>;
  }

  // 3. Busca produtos
  const { data, error } = await listProducts({ filter: { storeId } });

  if (error) {
    return <div className="p-10 text-red-600">Erro ao buscar: {error.message}</div>;
  }

  const products = data?.data ?? [];

  // 4. Mostra na tela
  return (
    <main className="min-h-screen p-10 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center text-gray-900">Minha Loja Digital</h1>
        
        {products.length === 0 ? (
          <p className="text-center bg-white p-10 rounded">Nenhum produto encontrado.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product: any) => {
              // Pegamos a URL da imagem grande
              const imageUrl = product.attributes.large_thumb_url;

              return (
              <div key={product.id} className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition overflow-hidden">
                
                {/* --- AQUI ESTÁ A CORREÇÃO: A IMAGEM --- */}
                {imageUrl ? (
                  <img 
                    src={imageUrl} 
                    alt={product.attributes.name}
                    className="w-full h-64 object-cover"
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500">
                    Sem imagem
                  </div>
                )}
                {/* -------------------------------------- */}

                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{product.attributes.name}</h2>
                  
                  <div 
                    className="text-gray-600 mb-4 text-sm line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: product.attributes.description }} 
                  />
                  
                  <div className="flex justify-between items-center mt-4 border-t pt-4">
                    <span className="text-2xl font-bold text-green-600">
                      {product.attributes.price_formatted}
                    </span>
                    <a 
                      href={product.attributes.buy_now_url}
                      target="_blank"
                      className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition"
                    >
                      Comprar
                    </a>
                  </div>
                </div>
              </div>
            )})}
          </div>
        )}
      </div>
    </main>
  );
}