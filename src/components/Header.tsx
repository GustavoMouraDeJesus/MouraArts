import { useEffect, useState } from "react"

const images = [
    "/imagens/1.png",
    "/imagens/2.png",
    "/imagens/3.jpeg",
    "/imagens/4.png",
]

export default function HeaderCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [])

  return (
    <header className="relative h-[40vh] w-full overflow-hidden">

      {/* Slides */}
      <div
  className="flex h-full transition-transform duration-700 ease-in-out"
  style={{
    transform: `translateX(-${current * 100}%)`,
  }}
>
  {images.map((image, index) => (
    <div
      key={index}
      className="min-w-full h-full"
    >
      <img
        src={image}
        alt={`Slide ${index + 1}`}
        className="w-full h-full object-container"
      />
    </div>
  ))}
</div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Conteúdo */}
      <div className="absolute left-10 top-1/2 z-10 -translate-y-1/2 text-white">
        <h1 className="text-5xl font-bold md:text-7xl">
          SUA MARCA
        </h1>

        <p className="mt-4 max-w-[500px] text-lg text-zinc-200">
          Design moderno, impacto visual e uma experiência premium.
        </p>

        <button className="mt-6 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105">
          Explorar
        </button>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`rounded-full transition-all duration-300 ${
              current === index
                ? "h-2 w-2 bg-white w-8"
                : "h-2 w-2 bg-white/50"
            }`}
          />
        ))}
      </div>

    </header>
  )
}



