import { Phone, Mail, MapPin} from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-zinc-950 border-red-600 text-zinc-300">
            <div className="mx-auto max-w-7xl py-16">

                {/* CTA */}
                <div className="mb-14 rounded-2xl bg-zinc-900 p-8 text-center">
                    <h2 className="text-3xl font-bold text-wite">Solicite seu orçamento gratuito
                    </h2>

                    <p className="mt-3 text--zinc-400">
                        Pronto para transformar suas ideias em um projeto profissional e impactante!
                    </p>

                    <a
  href="https://wa.me/5511996672651"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-6 rounded-full bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700"
>
  Falar no WhatsApp
</a>
                </div>

                {/* Conteúdo */}
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

                    <div>
                        <h3 className="text-2xl font-bold text-white>">Moura Arts</h3>

                        <p className="mt-4 text-sm leading-6">
                            Transformamos ideias em impacto visual através de faxadas comerciais, adesivos, lonas e comunicação visual de alta qualidade.
                        </p>
                    </div>

                    {/* Serviços */}
                    <div>
                        <h4 className="mb-4 text-lg font-semibold text-white">Serviços</h4>

                        <ul className="space-y-2">
                            <li>Faxadas Comerciais</li>
                            <li>Lonas Personalizadas</li>
                            <li>Adesivos</li>
                            <li>Artes para Caminhões</li>
                            <li>Redes Sociais</li>
                        </ul>
                    </div>

                    {/* Contato */}
                    <div>
                        <h4 className="mb-4 text-lg font-semibold text-white">Contato</h4>

                        <ul className="space-y-2">
                            <li>(11) 9 9667-2651</li>
                            <li>contato@mouraarts.com</li>
                            <li>São Paulo - SP</li>
                        </ul>
                    </div>
                    <div className="mt-12 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
                        <p>&copy; {new Date().getFullYear()} Moura Arts. Todos os direitos reservados.
                        </p>

                        <p className="mt-2">
                            Desenvolvido por <a href="https://www.linkedin.com/in/gustavo-moura-861938222/">Gustavo Moura</a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}