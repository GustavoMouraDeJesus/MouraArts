import { FaWhatsapp, FaSearch } from "react-icons/fa"

const Navbar = () => {
  return (
    <nav className="w-full h-40 bg-black flex items-center justify-between px-10 py-4">
      
      <img
        src="/imagens/logomouraarts.png"
        alt="Logo MouraArts"
        className="h-40 w-auto ml-15"
      />

      {/* Barra de busca */}
      
      <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-full px-5 py-3 w-[500px]">
        <FaSearch className="text-zinc-400 text-xl" />

        <input
          type="text"
          placeholder="Buscar produtos, artes e camisas..."
          className="bg-transparent outline-none text-white placeholder:text-zinc-500 w-full ml-3 text-lg"
          />
      </div>

         <a
        href="https://wa.me/5511996672651"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-5 py-3 rounded-full transition-all duration-300 text-2xl"
      >
        <FaWhatsapp className="text-5xl" />
        Fale Conosco
      </a>

    </nav>
  )
}

export default Navbar