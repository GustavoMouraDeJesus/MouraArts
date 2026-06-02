type ProductCardProps = {
    title: string;
    image: string;
    description: string;
}

export default function ProductCard({
    title,
    image,
    description,
    }: ProductCardProps) {
        return (
            <div className="overflow-hidden rounded-xl bg-zinc-900 transition hover:-translate-y-1 hover:shadow-xl">

                <img
                    src={image}
                    alt={title}
                    className="w-full object-cover"
                />

                <div className="p-5">
                    <h3 className="text-xl font-bold text-white">
                        {title}
                    </h3>

                    <p className="mt-2 text-zinc-400">
                        {description}
                    </p>

                    <button className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white">
                        Solicitar orçamento
                    </button>
                </div>
            </div>
        )
    }