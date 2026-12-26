import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabase";

type Project = {
  id: string;
  title: string;
  description: string;
  photo: string;
  url: string;
  tags: string[];
};

const projects = [
  {
    photo: "/images/im.png",
    title: "Montre Luxe",
    description: "Site vitrine élégant dédié à une marque de montres haut de gamme. Interface épurée mettant en valeur chaque modèle avec des animations fluides.",
    tags: ["React", "Tailwind", "Animation"],
    url: "https://montres-shop.vercel.app/",
  },
  {
    photo: "/images/im2.png",
    title: "Shoe Store",
    description: "Boutique e-commerce de chaussures avec catalogue filtrable, panier d'achat et paiement intégré. Design moderne orienté conversion.",
    tags: ["Next.js", "Supabase", "E-commerce"],
    url: "https://monsite-chaussures.com",
  },
  {
    photo: "/images/im3.png",
    title: "Restaurant En Ligne",
    description: "Plateforme de réservation et commande en ligne pour restaurant. Menu interactif et système de réservation de table en temps réel.",
    tags: ["React", "Node.js", "Réservation"],
    url: "https://monsite-restaurant.com",
  },
];

const contact = {
  email: "laye98334@gmail.com",
  whatsapp: "+223 68 38 15 96",
  github: "https://github.com/tonpseudo",
  linkedin: "https://linkedin.com/in/tonpseudo",
};

function AnimatedTitle({ text = "Bienvenue" }: { text?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const letters = containerRef.current?.querySelectorAll<HTMLSpanElement>(".letter");
    letters?.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100 + i * 70);
    });
  }, []);

const [projects, setProjects] = useState<Project[]>([]);

useEffect(() => {
  supabase
    .from("projects")
    .select("*")
    .order("ordre", { ascending: true })
    .then(({ data }) => {
      if (data) setProjects(data);
    });
}, []);

useEffect(() => {
  supabase.from("visiteurs").insert([{
    page: window.location.pathname,
    navigateur: navigator.userAgent.includes("Chrome") ? "Chrome"
      : navigator.userAgent.includes("Firefox") ? "Firefox"
      : navigator.userAgent.includes("Safari") ? "Safari"
      : "Autre",
  }]);
}, []);
  return (
    <div ref={containerRef} className="flex justify-center flex-wrap gap-[2px]">
      {[...text].map((char, i) => (
        <span
          key={i}
          className="letter text-white font-thin text-5xl sm:text-6xl md:text-8xl"
          style={{ display: "inline-block", opacity: 0 }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}

export default function Accueil() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-[#120524] pb-20 md:pb-32 rounded-b-[10%] md:rounded-b-[20%]">
        <nav className="bg-[#120524] flex h-16 items-center justify-center gap-6 md:gap-12 px-4 md:px-8 py-1">
          <a className="text-white font-bold hover:text-orange-200 text-sm md:text-base" href="#accueil">Profil</a>
          <a className="text-white font-bold hover:text-orange-200 text-sm md:text-base" href="#projets">Projets</a>
          <a className="text-white font-bold hover:text-orange-200 text-sm md:text-base" href="#contact">Contact</a>
          
        </nav>

        <div className="flex flex-col items-center px-6 md:px-10 pt-10 md:pt-16 gap-6 md:gap-10">
          <AnimatedTitle text="Bienvenue" />

          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 w-full max-w-5xl">
            <p className="text-orange-200 text-base sm:text-lg md:text-2xl font-thin text-center md:text-left max-w-xl">
              Je m'appelle Boubacar Sacko, développeur front-end basé au Mali.
              Je suis spécialisé dans la création de sites web et de plateformes
              de réservation e-commerce, avec pour objectif de concevoir des
              interfaces modernes, épurées et soignées.
            </p>
            <img
              className="w-48 sm:w-56 md:w-72 md:ml-auto rounded-xl object-cover"
              src="images/img.png"
              alt="photo de Boubacar Sacko"
            />
          </div>
        </div>
      </section>

      {/* ── PROJETS ── */}
      <section id="projets" className="py-20 px-6 md:px-12">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-thin text-gray-900">Projets & Expériences</h2>
          <p className="text-gray-400 mt-3 text-base font-light">
            Une sélection de réalisations récentes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-300"
            >
              <div className="overflow-hidden h-52 bg-gray-50">
                <img
                  src={project.photo}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col gap-3 flex-1">
                <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-[#120524]/10 text-[#120524] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 mt-auto border-t border-gray-100">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#120524] hover:text-orange-400 transition-colors flex items-center gap-1"
                    >
                      <span>🌐</span> Voir le projet
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="bg-[#120524] mt-20 rounded-t-[10%] md:rounded-t-[20%] py-24 px-6 md:px-12">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-thin text-white">Contact</h2>
          <p className="text-orange-200/70 mt-3 text-base font-light">
            Travaillons ensemble sur votre prochain projet.
          </p>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-12">

          {/* Gauche — infos */}
          <div className="flex flex-col gap-6 lg:w-1/2">
            <p className="text-white/70 text-base font-light leading-relaxed">
              Je suis disponible pour des missions freelance, des collaborations
              ou simplement pour échanger sur un projet. N'hésitez pas à me contacter.
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 text-white hover:text-orange-200 transition-colors group"
            >
              <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:border-orange-200 transition-colors text-lg">
                ✉️
              </div>
              <div>
                <p className="text-xs text-white/40 font-light">Email</p>
                <p className="text-sm">{contact.email}</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${contact.whatsapp.replace(/\s+/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-white hover:text-orange-200 transition-colors group"
            >
              <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:border-orange-200 transition-colors text-lg">
                💬
              </div>
              <div>
                <p className="text-xs text-white/40 font-light">WhatsApp</p>
                <p className="text-sm">{contact.whatsapp}</p>
              </div>
            </a>

            <div className="flex gap-4 mt-2">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/50 hover:text-orange-200 border border-white/20 hover:border-orange-200 px-4 py-2 rounded-full transition-colors"
              >
                GitHub
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/50 hover:text-orange-200 border border-white/20 hover:border-orange-200 px-4 py-2 rounded-full transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Droite — formulaire */}
          <form
            className="lg:w-1/2 flex flex-col gap-4"
           onSubmit={async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const name = (form.elements.namedItem("name") as HTMLInputElement).value;
  const email = (form.elements.namedItem("email") as HTMLInputElement).value;
  const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

  const { error } = await supabase
    .from("messages")
    .insert([{ name, email, message }]);

  if (!error) {
    alert("Message envoyé ✅");
    form.reset();
  } else {
    alert("Erreur lors de l'envoi ❌");
  }
}}
>
            <input
              name="name"
              type="text"
              required
              placeholder="Votre nom"
              className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-200/50 transition-colors"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Votre email"
              className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-200/50 transition-colors"
            />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Votre message..."
              className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-200/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="bg-orange-200 text-[#120524] font-semibold rounded-xl py-3 text-sm hover:bg-orange-300 transition-colors mt-1"
            >
              Envoyer le message
            </button>
          </form>
        </div>

        <p className="text-center text-white/20 text-xs mt-20 font-light">
          © {new Date().getFullYear()} Boubacar Sacko — Tous droits réservés
        </p>
        {/* Lien discret dashboard — bas de page */}
<a
  href="/dashboard"
  className="fixed bottom-4 right-4 text-white/10 hover:text-white/40 text-xs transition-colors"
>
  ⚙
</a>
      </section>
    </>
  );
}