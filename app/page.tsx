"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  FaWhatsapp,
  FaStar,
  FaShippingFast,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Slide from "./components/Swipper/Slide";

export default function Home() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sobreRef = useRef(null);
  const isSobreInView = useInView(sobreRef, { once: true, margin: "-80px" });

  const diferenciaisRef = useRef(null);
  const isDiferenciaisInView = useInView(diferenciaisRef, {
    once: true,
    margin: "-80px",
  });

  const ctaRef = useRef(null);
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const ondeRef = useRef(null);
  const isOndeInView = useInView(ondeRef, { once: true, margin: "-80px" });

  const footerRef = useRef(null);
  const isFooterInView = useInView(footerRef, { once: true, margin: "-40px" });

  // Pulse animation for WhatsApp buttons
  const whatsappPulse = {
    scale: [1, 1.06, 1],
    boxShadow: [
      "0 0 0px 0px rgba(0, 219, 64, 0.4)",
      "0 0 12px 6px rgba(0, 219, 64, 0.25)",
      "0 0 0px 0px rgba(0, 219, 64, 0.4)",
    ],
  };

  return (
    <main className="font-poppins text-[#171717]">
      {/* HERO */}
      <section className="bg-[#412234] text-[#412234] px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl xs:text-4xl lg:text-5xl font-bold"
        >
          Rony Multimarcas
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Image
            src="/logooo.png"
            alt="Rony Multimarcas"
            width={300}
            height={300}
            className="mx-auto"
          />
        </motion.div>

        <p className="mt-4 text-[#F4EAE0] max-w-xl mx-auto">
          Perfumes, cosméticos e moda íntima das melhores marcas.
        </p>

        <motion.a
          href="https://wa.me/5511987934296"
          target="_blank"
          rel="noopener noreferrer"
          animate={whatsappPulse}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-6 inline-flex items-center gap-2 bg-[#00DB40] text-white px-6 py-3 rounded-lg font-semibold cursor-pointer"
        >
          <FaWhatsapp className="text-xl" /> Falar no WhatsApp
        </motion.a>
      </section>

      <section>
        <Slide />
      </section>

      {/* SOBRE */}
      <section ref={sobreRef} className="px-6 py-16 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          animate={isSobreInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl lg:text-3xl font-bold mb-4 text-[#171717]"
        >
          Sobre a loja
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, x: -40 }}
          animate={isSobreInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="text-[#171717] leading-loose"
        >
          Nós existimos para facilitar o acesso a produtos de beleza e cuidados
          pessoais sem complicação. Aqui você encontra uma seleção de marcas
          conhecidas, com opções para o dia a dia e também para cuidados mais
          específicos. Mais do que vender produtos, a loja busca oferecer uma
          experiência simples, prática e acessível, conectando você ao que há de
          melhor em cosméticos e moda íntima de forma direta e confiável.
        </motion.p>
      </section>

      {/* PRODUTOS */}
      <section ref={ref} className="bg-white px-6 py-16">
        <h2 className="text-2xl lg:text-3xl font-bold text-center mb-10 text-[#171717]">
          Categorias
        </h2>

        <div className="grid gap-6 xs:grid-cols-1 lg:grid-cols-4">
          {["Perfumes", "Cosméticos", "Cuidados pessoais", "Moda íntima"].map(
            (item, index) => {
              const direction = index % 2 === 0 ? 1 : -1;

              return (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, rotate: 0, scale: 0.9 }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          rotate: [0, 6 * direction, -6 * direction, 0],
                          scale: [0.9, 1.05, 1],
                        }
                      : {}
                  }
                  transition={{
                    duration: 1.2,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#F4EAE0] p-6 rounded-xl text-center text-[#171717]"
                >
                  <h3 className="font-semibold">{item}</h3>
                </motion.div>
              );
            }
          )}
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section
        ref={diferenciaisRef}
        className="px-6 py-16 bg-[#F4EAE0] text-[#171717]"
      >
        <div className="grid gap-6 lg:grid-cols-3 text-center">
          {[
            {
              icon: <FaStar className="mx-auto text-[#412234] text-2xl" />,
              label: "Produtos originais",
            },
            {
              icon: (
                <FaShippingFast className="mx-auto text-[#412234] text-2xl" />
              ),
              label: "Entrega rápida",
            },
            {
              icon: <FaWhatsapp className="mx-auto text-[#412234] text-2xl" />,
              label: "Atendimento via WhatsApp",
            },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isDiferenciaisInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ y: -4 }}
            >
              {item.icon}
              <p className="mt-2">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        ref={ctaRef}
        className="bg-[#412234] text-white text-center py-20"
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isCtaInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl lg:text-3xl font-bold"
        >
          Peça agora mesmo
        </motion.h2>

        <motion.a
          href="https://wa.me/5511987934296"
          animate={whatsappPulse}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-6 inline-block bg-[#00DB40] text-white px-8 py-4 rounded-lg font-semibold"
        >
          Falar no WhatsApp
        </motion.a>
      </section>

      {/* ONDE ESTAMOS */}
      <section ref={ondeRef} className="bg-[#F4EAE0] px-6 py-16 text-[#171717]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isOndeInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-2xl lg:text-3xl font-bold text-center mb-10"
        >
          Onde estamos
        </motion.h2>

        <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isOndeInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="relative w-full h-[300px] lg:h-[400px]"
          >
            <Image
              src="/loja.jpeg"
              alt="Loja Rony Multimarcas"
              fill
              className="object-cover rounded-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isOndeInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <FaMapMarkerAlt className="text-[#412234]" />
              <h3 className="text-xl font-semibold">Endereço</h3>
            </div>

            <p className="leading-relaxed">
              Av Sara Kubitschek, 962 - Castro Alves (Cidade Tiradentes)
              <br />
              São Paulo - SP
              <br />
              CEP: 08474-000
            </p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <motion.footer
        ref={footerRef}
        initial={{ opacity: 0 }}
        animate={isFooterInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center justify-center text-center py-6 text-sm text-[#171717]"
      >
        <p>Rony Multimarcas © Todos os direitos reservados</p>
        <div className="flex justify-center items-center mt-4">
          <p>Desenvolvido por:</p>
          <a target="_blank" href="https://jveiga.dev">
            <Image
              src="/logo-jveiga.png"
              alt="Newsletter"
              width={100}
              height={200}
              className="ml-2 cursor-pointer"
            />
          </a>
        </div>
      </motion.footer>
    </main>
  );
}
