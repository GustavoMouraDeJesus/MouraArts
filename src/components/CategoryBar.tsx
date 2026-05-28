import { FaBars } from "react-icons/fa"

const CategoryBar = () => {
  return (
    <div className="w-full bg-zinc-950 border-t border-zinc-800">

      <div className="relative h-14 flex items-center px-10 text-white text-lg font-medium">

        {/* Esquerda */}
        <button className="absolute left-10 flex items-center gap-3 hover:text-yellow-400 transition ml-14">
          <FaBars />
          Todos os serviços
        </button>

        {/* Centro */}
        <div className="mx-auto flex items-center gap-12">

          <button className="hover:text-yellow-400 transition">
            Camisetas
          </button>

          <button className="hover:text-yellow-400 transition">
            Artes 3D
          </button>

          <button className="hover:text-yellow-400 transition">
            Arte 2D
          </button>

          <button className="hover:text-yellow-400 transition">
            Lona para agrupamento
          </button>

          <button className="hover:text-yellow-400 transition">
            Faixada para comércios
          </button>

        </div>

      </div>

    </div>
  )
}

export default CategoryBar