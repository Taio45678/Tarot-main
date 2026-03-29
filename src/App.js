import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-scroll";
import Countdown from "./components/countdown.js";
import StarsCanvas from "./components/starscanvas.js";

const services = [
  {
    title: "Masajes Holísticos",
    description:
      "Relaja tu cuerpo y equilibra tu mente con masajes que integran técnicas tradicionales y energéticas.",
    img: "https://i.imgur.com/bEghrUz.jpeg",
    tag: "Presencial",
  },
  {
    title: "Reiki",
    description:
      "Canalización de energía universal para armonizar tu cuerpo, mente y espíritu.",
    img: "https://i.imgur.com/dKS2hNU.jpeg",
    tag: "A distancia",
  },
  {
    title: "Cristales Tameana",
    description:
      "Ritual energético con cristales de cuarzo para desbloquear tu energía y elevar tu vibración.",
    img: "https://i.imgur.com/U5ixyw4.jpeg",
    tag: "A distancia",
  },
  {
    title: "Alineación de Chakras",
    description:
      "Restaura el equilibrio natural de tus chakras para mejorar tu bienestar físico y emocional.",
    img: "https://i.imgur.com/kLwMeVz.jpeg",
    tag: "A distancia",
  },
  {
    title: "Limpiezas Energéticas y Cirugía Astral",
    description:
      "Limpia bloqueos energéticos profundos y experimenta una conexión renovada con tu ser.",
    img: "https://i.imgur.com/5RYN9z3.jpeg",
    tag: "A distancia",
  },
  {
    title: "Lecturas de Tarot",
    description:
      "Descubre respuestas claras y guía espiritual para iluminar decisiones y procesos personales.",
    img: "https://i.imgur.com/0K3b8Qj.jpeg",
    tag: "A distancia",
  },
];

const faqs = [
  {
    question: "¿Qué es un masaje holístico?",
    answer:
      "Busca equilibrar cuerpo, mente y espíritu, liberando bloqueos energéticos y mejorando el bienestar general.",
  },
  {
    question: "¿Puedo recibir sesión Reiki a distancia?",
    answer:
      "Sí, las sesiones a distancia son efectivas porque la energía no depende de la presencia física.",
  },
  {
    question: "¿Cómo funciona la lectura de Tarot?",
    answer:
      "A través de la interpretación de la tirada para aportar claridad, reflexión y guía en tu camino.",
  },
  {
    question: "¿Qué beneficios ofrecen los cristales?",
    answer:
      "Ayudan a equilibrar emociones, sostener procesos de sanación y promover armonía interior.",
  },
];

const processSteps = [
  {
    title: "Escucha inicial",
    description:
      "Comenzamos con una conversacion para comprender tu momento actual y tus necesidades energeticas.",
  },
  {
    title: "Sesion personalizada",
    description:
      "Diseño la experiencia segun tu objetivo: armonizacion, claridad emocional, o desbloqueo interior.",
  },
  {
    title: "Integracion",
    description:
      "Te comparto recomendaciones simples para sostener los cambios y cuidar tu energia en el dia a dia.",
  },
];

function App() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="font-serif text-spiritualBlue bg-[#090312] min-h-screen relative overflow-hidden">
      <StarsCanvas />
      <div className="pointer-events-none fixed top-[-10rem] left-[-8rem] w-[24rem] h-[24rem] rounded-full bg-[#5f2fbf]/25 blur-[110px] z-0" />
      <div className="pointer-events-none fixed top-[20%] right-[-7rem] w-[22rem] h-[22rem] rounded-full bg-[#1bb8b0]/15 blur-[110px] z-0" />
      <div className="pointer-events-none fixed bottom-[-8rem] left-[25%] w-[18rem] h-[18rem] rounded-full bg-[#df6cff]/20 blur-[110px] z-0" />

      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#0f0620]/75 border-b border-[#b389ff]/20">
        <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <span className="text-white text-xl font-bold tracking-wide drop-shadow-[0_0_12px_rgba(195,134,255,0.45)]">
            Luz del Alma
          </span>
          <div className="hidden md:flex items-center gap-6 text-sm text-white/90">
            {["quien-soy", "servicios", "metodo", "faq", "contacto"].map((item) => (
              <Link
                key={item}
                to={item}
                smooth
                duration={500}
                offset={-75}
                className="cursor-pointer hover:text-[#dc9dff] transition-colors"
              >
                {item.replace("-", " ").toUpperCase()}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] px-6 text-center bg-[radial-gradient(circle_at_50%_30%,rgba(111,49,180,0.40),rgba(9,3,18,0.20)_45%,rgba(9,3,18,0.95)_90%)]">
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090312] to-transparent" />
        <motion.img
          src="https://i.imgur.com/IDSFJYo.png"
          alt="Luz del Alma"
          className="w-40 md:w-56 object-contain drop-shadow-[0_0_35px_rgba(211,157,255,0.55)]"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        />
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-white mt-6 drop-shadow-[0_0_18px_rgba(164,122,255,0.35)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Sana. Reconecta. Florece.
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-[#efe2ff] mt-4 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Terapias energéticas y acompañamiento espiritual para volver a tu centro
          con claridad, calma y propósito.
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="servicios" smooth duration={500} offset={-75}>
            <motion.button
              aria-label="Explorar servicios"
              className="px-7 py-3 bg-[#ecdbff] text-[#3f0f73] font-bold rounded-full shadow-[0_0_20px_rgba(185,128,255,0.5)] hover:shadow-[0_0_30px_rgba(185,128,255,0.75)]"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              Explorar servicios
            </motion.button>
          </Link>
          <a
            href="https://wa.me/543854133379?text=Hola,%20quiero%20información%20sobre%20tus%20sesiones."
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3 rounded-full border border-[#d2adff]/60 text-[#f5ebff] font-semibold hover:bg-[#a665ff]/15 transition-colors"
          >
            Reservar por WhatsApp
          </a>
        </div>
      </section>

      <section
        id="quien-soy"
        className="relative z-10 py-20 px-6 bg-gradient-to-b from-[#f8f0ff] to-[#ecdeff] text-gray-800"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://i.imgur.com/MOp39kI.jpeg"
              alt="Veronica Meda"
              className="rounded-2xl shadow-[0_20px_60px_rgba(94,30,164,0.28)] w-full h-auto object-cover border border-[#cfabff]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.25em] text-xs text-[#8035d8] font-bold mb-3">
              Guia espiritual
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#5e1ea4]">¿Quién soy?</h2>
            <p className="text-lg leading-relaxed mb-5">
              Soy <span className="font-bold text-[#6b27ba]">Veronica Meda</span>.
              Acompaño procesos de sanacion y equilibrio desde una mirada integral
              que une cuerpo, mente y energia.
            </p>
            <p className="text-lg leading-relaxed mb-5">
              Integro masajes con aceites esenciales, lectura de tarot y trabajo
              energetico con cristales para ayudarte a liberar bloqueos, recuperar
              claridad y reconectar con tu fuerza interior.
            </p>
            <p className="text-lg leading-relaxed">
              Este espacio esta pensado para que te sientas contenida, escuchada y
              guiada en cada etapa de tu camino.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="servicios" className="relative z-10 py-20 px-6 bg-gradient-to-b from-[#140726] via-[#1d0b34] to-[#130624]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-[#f3e6ff] mb-3">Servicios</h2>
          <p className="text-center text-[#d9b7ff] mb-12">
            Sesiones personalizadas para tu bienestar emocional, energetico y espiritual.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className="bg-[linear-gradient(155deg,rgba(255,255,255,0.92),rgba(245,231,255,0.86))] rounded-2xl p-6 shadow-[0_10px_30px_rgba(8,0,30,0.45)] border border-[#e5c8ff] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(169,106,255,0.4)] transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-xl mb-5 border border-[#dcb9ff]"
                />
                <div className="flex justify-between items-start gap-3 mb-3">
                  <h3 className="text-xl font-bold text-[#4f1888]">{service.title}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#2b0d4f] text-[#e7d0ff] whitespace-nowrap">
                    {service.tag}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="retiro" className="relative z-10 py-20 px-6 bg-[radial-gradient(circle_at_15%_20%,rgba(127,57,199,0.20),rgba(248,240,255,0.95)_45%,rgba(242,222,255,1)_100%)]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://i.imgur.com/dq9mlzo.jpeg"
              alt="Retiro espiritual Luz del Alma"
              className="rounded-2xl shadow-[0_18px_40px_rgba(63,12,100,0.35)] object-cover w-full h-auto border border-[#d8b6ff]"
            />
          </motion.div>
          <motion.div
            className="rounded-2xl border border-[#d9b0ff] bg-white/85 backdrop-blur-sm shadow-[0_18px_45px_rgba(84,20,145,0.26)] p-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-[#5f1aa8] mb-4">Retiro Espiritual</h2>
            <p className="text-gray-700 mb-4">
              Una experiencia transformadora para renovar energia, profundizar en tu
              autoconocimiento y abrir espacio para una vida mas consciente.
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Incluye:</strong> meditacion guiada, alojamiento, comidas completas,
              talleres de musica y movimiento, y actividades de conexion con la naturaleza.
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Ubicacion:</strong> Capilla del Monte, Cordoba, Argentina
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Fecha:</strong> 28 al 30 de marzo de 2025
            </p>
            <div className="text-center my-6 bg-[linear-gradient(140deg,#f9f2ff,#f0dcff)] rounded-xl p-4 border border-[#e4c3ff]">
              <p className="text-[#6423ad] font-bold mb-2">
                Reserva antes del 15 de marzo para acceder al descuento especial
              </p>
              <Countdown targetDate="2025-03-15T23:59:59" />
            </div>
            <motion.a
              href="https://wa.me/543854133379?text=Hola,%20quiero%20saber%20mas%20sobre%20el%20retiro%20espiritual."
              target="_blank"
              rel="noreferrer"
              className="inline-block px-6 py-3 bg-[#5d22a3] text-white font-bold rounded-full shadow-[0_0_20px_rgba(120,58,190,0.5)] hover:bg-[#4f1b8d] transition-colors"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Reservar mi lugar
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section id="metodo" className="relative z-10 py-20 px-6 bg-gradient-to-b from-[#efe0ff] to-[#f8f1ff]">
        <div className="max-w-6xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs text-[#7a33d0] font-bold mb-3 text-center">
            Metodo de trabajo
          </p>
          <h2 className="text-4xl font-bold text-center text-[#42107a] mb-12">
            Una experiencia profesional y humana
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                className="bg-white rounded-2xl p-6 border border-[#e3c3ff] shadow-[0_10px_30px_rgba(92,23,157,0.12)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <p className="text-sm font-semibold text-[#7d38cf] mb-2">Paso {index + 1}</p>
                <h3 className="text-2xl font-bold text-[#4f1888] mb-3">{step.title}</h3>
                <p className="text-gray-700 leading-relaxed">{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="relative z-10 py-20 px-6 bg-gradient-to-b from-[#0e041f]/95 to-[#14072a]/95">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-10">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article key={faq.question} className="rounded-xl bg-white/10 border border-[#c695ff]/30">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-left p-5 text-white font-semibold hover:text-[#f0dbff] transition-colors"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="text-2xl leading-none">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 text-white/90 leading-relaxed">{faq.answer}</p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contacto" className="relative z-10 py-20 px-6 bg-gradient-to-b from-[#dec0ff] to-[#fdf9ff] text-center">
        <div className="max-w-4xl mx-auto p-8 md:p-10 bg-[linear-gradient(150deg,rgba(255,255,255,0.95),rgba(246,233,255,0.9))] rounded-2xl shadow-[0_16px_45px_rgba(76,14,138,0.22)] border border-[#e4c6ff]">
          <h2 className="text-4xl font-bold text-[#4e148a] mb-4">Contacto</h2>
          <p className="text-lg text-gray-700 mb-8">
            Si quieres informacion sobre sesiones, horarios o costos, escribeme y te ayudo.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-8 text-left">
            <div className="rounded-xl bg-[#f4e6ff] p-4 border border-[#e5c7ff]">
              <p className="text-sm text-[#6b2cb5] font-semibold mb-1">Modalidad</p>
              <p className="text-gray-700">Presencial y a distancia</p>
            </div>
            <div className="rounded-xl bg-[#f4e6ff] p-4 border border-[#e5c7ff]">
              <p className="text-sm text-[#6b2cb5] font-semibold mb-1">Respuesta</p>
              <p className="text-gray-700">Te respondo dentro de las 24 hs</p>
            </div>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://www.instagram.com/lluzdelalmaa/"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full bg-[#f4e4ff] text-[#5b1aa2] font-semibold hover:bg-[#ebd0ff]"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100053547937565"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full bg-[#f4e4ff] text-[#5b1aa2] font-semibold hover:bg-[#ebd0ff]"
            >
              Facebook
            </a>
            <a
              href="https://wa.me/543854133379?text=Buenas,%20me%20interesaron%20tus%20servicios.%20Quisiera%20mas%20informacion."
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full bg-[#5b1fa2] text-white font-semibold shadow-[0_0_15px_rgba(133,68,206,0.4)] hover:bg-[#4f188d]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 text-center text-white/70 text-sm py-6 bg-[#090312] border-t border-[#bb90ff]/20">
        Luz del Alma · Espacio de bienestar y transformacion interior
      </footer>
    </div>
  );
}

export default App;
