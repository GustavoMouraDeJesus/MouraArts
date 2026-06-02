import { FaBars } from "react-icons/fa"

const CategoryBar = () => {
  return (
    <div className="w-full bg-zinc-950 border-t border-zinc-800 h-20 flex items-center">

      <div className="relative w-full h-full flex items-center text-white text-lg font-medium">

  {/* Esquerda */}
  <button className="absolute left-20 flex items-center gap-3 hover:text-yellow-400 transition whitespace-nowrap cursor-pointer">
    <FaBars />
    TODOS OS SERVIÇOS
  </button>

  {/* Centro */}
  <div className="flex w-full justify-center gap-12 whitespace-nowrap">
    <button className="hover:text-yellow-400 transition cursor-pointer">
      CAMISETAS
    </button>

    <button className="hover:text-yellow-400 transition cursor-pointer">
      ARTES 3D
    </button>

    <button className="hover:text-yellow-400 transition cursor-pointer">
      ARTE 2D
    </button>

    <button className="hover:text-yellow-400 transition cursor-pointer">
      LONA PARA AGRUPAMENTO
    </button>

    <button className="hover:text-yellow-400 transition cursor-pointer">
      FAIXADAS PARA COMÉRCIOS
    </button>
  </div>

</div>

    </div>
  )
}

export default CategoryBar