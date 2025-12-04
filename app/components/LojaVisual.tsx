"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const CATEGORIAS = ["Todos", "Imagens", "Vídeos", "Músicas", "Ebooks", "Prompts", "3D Models"];

export default function LojaVisual({ products }: { products: any[] }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [menuAberto, setMenuAberto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efeito para mudar a cor do menu quando rola a página
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lógica de Filtro
  const produtosFiltrados = products.filter((produto) => {
    if (categoriaAtiva === "Todos") return true;
    const nome = produto.attributes.name.toLowerCase();
    const categoria = categoriaAtiva.toLowerCase();
    if (categoria === "imagens") return nome.includes("pack") || nome.includes("foto") || nome.includes("imagem");
    return nome.includes(categoria.slice(0, -1));
  });

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden">
      
      {/* --- 1. FAIXA DE ANÚNCIO (TOP BAR) --- */}
      <div className="bg-gradient-to-r from-purple-900 via-pink-800 to-purple-900 text-white text-xs md:text-sm font-bold py-2 overflow-hidden relative z-50">
        <motion.div 
          animate={{ x: ["100%", "-100%"] }} 
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="whitespace-nowrap w-full text-center"
        >
          🚀 PROMOÇÃO DE LANÇAMENTO: USE O CUPOM "CYBER2025" PARA 50% DE DESCONTO!  •  NOVAS ARTES ADICIONADAS TODA SEXTA-FEIRA  •
        </motion.div>
      </div>

      {/* --- 2. HEADER PROFISSIONAL (MENU) --- */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-neutral-950/90 backdrop-blur-md border-b border-white/5 py-3 top-8" : "bg-transparent py-6 top-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 cursor-pointer">
            CYBER<span className="text-purple-500">.</span>STORE
          </div>

          {/* Menu Desktop (Escondido no Celular) */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
            <a href="/" className="hover:text-white transition">Home</a>
            <a href="/sobre" className="hover:text-white transition">Sobre</a>
            <a href="#" className="hover:text-white transition">Licenças</a>
            <a href="/contato" className="hover:text-white transition">Contato</a>
          </nav>

          {/* Botão Hambúrguer (Aparece só no Celular) */}
          <button 
            onClick={() => setMenuAberto(!menuAberto)}
            className="md:hidden text-white p-2 focus:outline-none z-50"
          >
            {/* Ícone Animado (X ou 3 Barras) */}
            <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
               <motion.span animate={{ rotate: menuAberto ? 45 : 0, y: menuAberto ? 8 : 0 }} className="block w-full h-0.5 bg-white origin-center transition-all" />
               <motion.span animate={{ opacity: menuAberto ? 0 : 1 }} className="block w-full h-0.5 bg-white transition-all" />
               <motion.span animate={{ rotate: menuAberto ? -45 : 0, y: menuAberto ? -8 : 0 }} className="block w-full h-0.5 bg-white origin-center transition-all" />
            </div>
          </button>
        </div>
      </header>

      {/* --- MENU MOBILE (GAVETA LATERAL) --- */}
      <AnimatePresence>
        {menuAberto && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 bg-neutral-900 z-40 pt-32 px-10 md:hidden"
          >
            <nav className="flex flex-col gap-8 text-2xl font-bold text-gray-300">
              <a href="#" className="hover:text-purple-400">Home</a>
              <a href="#" className="hover:text-purple-400">Minha Conta</a>
              <a href="#" className="hover:text-purple-400">Meus Pedidos</a>
              <a href="#" className="hover:text-purple-400 text-purple-500">Suporte</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 3. SLIDER (Com ajuste de marginTop por causa do Header fixo) --- */}
      <div className="relative h-[60vh] md:h-[550px] w-full">
        <Swiper
          spaceBetween={0}
          centeredSlides={true}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination, Navigation]}
          className="h-full w-full"
        >
          <SwiperSlide>
            <div className="relative w-full h-full">
              {/* Suas Imagens */}
              <img src="/banner-mobile.jpg" className="block md:hidden w-full h-full object-cover opacity-70" alt="Mobile" />
              <img src="/banner.jpg" className="hidden md:block w-full h-full object-cover opacity-60" alt="Desktop" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-20">
                <motion.h1 
                  initial={{ y: 30, opacity: 0 }} 
                  animate={{ y: 0, opacity: 1 }} 
                  className="text-5xl md:text-7xl font-black text-white drop-shadow-2xl"
                >
                  ARTE DO FUTURO
                </motion.h1>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* --- 4. BARRA DE CATEGORIAS (Scrollável no Mobile) --- */}
      <div className="sticky top-[80px] z-30 py-6 bg-neutral-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
          <div className="flex md:justify-center gap-3 min-w-max px-2">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaAtiva(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap border ${
                  categoriaAtiva === cat 
                    ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" 
                    : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- LISTA DE PRODUTOS --- */}
      <div className="max-w-7xl mx-auto px-4 py-12 min-h-[500px]">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {produtosFiltrados.map((product) => (
              <motion.div 
                layout
                key={product.id}
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all shadow-lg"
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={product.attributes.large_thumb_url} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                    <span className="font-bold text-white text-lg">{product.attributes.price_formatted}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{product.attributes.name}</h3>
                  <a 
                    href={product.attributes.buy_now_url}
                    target="_blank"
                    className="block w-full text-center bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg transition"
                  >
                    COMPRE AS MELHORES ARTES GENERATIVAS
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}