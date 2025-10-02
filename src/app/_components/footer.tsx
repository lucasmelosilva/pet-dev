import royal from "@/../public/royal.png"
import golden from "@/../public/golden.png"
import primier from "@/../public/primier.png"
import natural from "@/../public/natural.png"
import whiskas from "@/../public/whiskas.png"
import Image from "next/image"

import { FacebookLogoIcon, InstagramLogoIcon, XLogoIcon } from "@phosphor-icons/react/dist/ssr"

const brands = [
  { name: "Royal Canin", logo: royal },
  { name: "Golden", logo: golden },
  { name: "Primier", logo: primier },
  { name: "Formula Natural", logo: natural },
  { name: "Whiskas", logo: whiskas },
  { name: "Golden", logo: golden }
]

export function Footer() {
  return (
    <section className="bg-[#E84c3d] py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="border-b border-white/20 pb-8">
          <h4 className="text-3xl font-semibold mb-8 text-center">Marcas que trabalhamos</h4>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 items-center justify-around">
            {brands.map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-lg flex items-center justify-center">
                <Image src={item.logo} alt={item.name} width={100} height={50} className="object-contain" quality={100} style={{ width: "auto", height: "auto" }} />
              </div>
            ))}
          </div>
        </div>

        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 mt-5">
          <div>
            <h3 className="text-2xl font-semibold mb-2">Pet Shop Dev</h3>
            <p className="mb-4">Cuidando do seu amigo com amor e dedicação</p>
            <a href="#" className="bg-green-500 hover:bg-green-600 duration-300 px-4 py-2 rounded-md">
              Contato via WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">Contato</h3>
            <p>Rua Antônio Azul, 9892</p>
            <p>Belo Zuzu, PE - CEP 33242-321</p>
            <p>Tel: (212) 9 9098-3123</p>
            <p>Email: contato@petshop.com</p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">Redes Sócias</h3>
            <div className="flex gap-3">
              <a href="#" className="text-2xl">
                <FacebookLogoIcon />
              </a>
              <a href="#" className="text-2xl">
                <InstagramLogoIcon />
              </a>
                <a href="#" className="text-2xl group">
                <XLogoIcon/>
                </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}