import { configureLemonSqueezy } from "@/lib/lemon";
import { listProducts } from "@lemonsqueezy/lemonsqueezy.js";

export default async function Home() {
  try {
    configureLemonSqueezy();
  } catch (error) {}

  const storeId = process.env.LEMONSQUEEZY_STORE_ID;
  const { data } = await listProducts({ filter: { storeId } });
  const products = data?.data ?? [];

  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-purple-500 selection:text-white">
      {/* Cabeçalho */}
      <header className="p-10 text-center border-b border-white/10 bg-gradient-to-b from-purple-900/20 to-transparent">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Galeria AI
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Artes generativas exclusivas de alta resolução.
        </p>
      </header>

      {/* Lista de Produtos */}
      <div className="max-w-7xl mx-auto p-10">
        {products.length === 0 ? (
          <div className="text-center p-20 border border-dashed border-gray-800 rounded-2xl">
            <p className="text-gray-500 text-xl">Carregando obras de arte...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product: any) => {
              const imageUrl = product.attributes.large_thumb_url;

              return (
                <div key={product.id} className="group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/20">
                  
                  {/* Imagem */}
                  <div className="relative h-80 overflow-hidden bg-gray-800">
                    {imageUrl ? (
                      <img 
                        src={imageUrl} 
                        alt={product.attributes.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-700">Sem Imagem</div>
                    )}
                    {/* Preço Flutuante */}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      <span className="font-bold text-white">
                        {product.attributes.price_formatted}
                      </span>
                    </div>
                  </div>

                  {/* Detalhes */}
                  <div className="p-6">
                    <h2 className="text-2xl font-bold mb-3 text-white">{product.attributes.name}</h2>
                    
                    <div 
                      className="text-gray-400 text-sm mb-6 line-clamp-2"
                      dangerouslySetInnerHTML={{ __html: product.attributes.description }} 
                    />
                    
                    <a 
                      href={product.attributes.buy_now_url}
                      target="_blank"
                      className="block w-full text-center bg-white text-black font-bold py-3 rounded-xl hover:bg-purple-500 hover:text-white transition-colors duration-300"
                    >
                      Adquirir Obra
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
      
      {/* Rodapé */}
      <footer className="text-center p-10 text-gray-600 text-sm border-t border-white/5">
        <p>&copy; 2025 Galeria Digital. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}