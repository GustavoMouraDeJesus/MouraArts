import ProductCard from "./ProductCard"
import { services } from "../data/services"

export default function ProductSection() {
    return (
        <section className="bg-black py-20">

            <div className="mx-auto max-w-7xl px-6">

                <h2 className="mb-10 text-center text-5xl font-bold text-white">
                    Nossos Serviços
                </h2>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">

                    {services.map((service) => (
                        <ProductCard
                            key={service.id}
                            title={service.title}
                            image={service.image}
                            description={service.description}
                            />
                    ))}
                </div>
            </div>
        </section>
    )
}