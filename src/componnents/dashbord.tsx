import { useEffect, useState } from "react";
import { supabase } from "../componnents/supabase";

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  lu: boolean;
  created_at: string;
};

export default function Dashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtre, setFiltre] = useState<"tous" | "non_lus" | "lus">("tous");

  // Charger les messages
  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    setLoading(true);
    const { data } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setMessages(data);
    setLoading(false);
  }

  // Marquer comme lu / non lu
  async function toggleLu(id: string, lu: boolean) {
    await supabase.from("messages").update({ lu: !lu }).eq("id", id);
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, lu: !lu } : m))
    );
  }

  // Supprimer un message
  async function supprimerMessage(id: string) {
    if (!confirm("Supprimer ce message ?")) return;
    await supabase.from("messages").delete().eq("id", id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }

  // Filtrer
  const messagesFiltres = messages.filter((m) => {
    if (filtre === "non_lus") return !m.lu;
    if (filtre === "lus") return m.lu;
    return true;
  });

  const nonLusCount = messages.filter((m) => !m.lu).length;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <div className="bg-[#120524] px-6 md:px-12 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-thin">Dashboard</h1>
          <p className="text-orange-200/60 text-sm mt-1">Gestion des messages</p>
        </div>
        <a
          href="/"
          className="text-white/50 hover:text-orange-200 text-sm transition-colors"
        >
          ← Retour au site
        </a>
      </div>

      <div className="px-6 md:px-12 py-10 max-w-5xl mx-auto">

        {/* Stats rapides */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-thin text-[#120524]">{messages.length}</p>
            <p className="text-xs text-gray-400 mt-1">Total messages</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-thin text-orange-400">{nonLusCount}</p>
            <p className="text-xs text-gray-400 mt-1">Non lus</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-thin text-green-500">{messages.length - nonLusCount}</p>
            <p className="text-xs text-gray-400 mt-1">Lus</p>
          </div>
        </div>

        {/* Filtres */}
        <div className="flex gap-3 mb-6">
          {(["tous", "non_lus", "lus"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFiltre(f)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                filtre === f
                  ? "bg-[#120524] text-white"
                  : "bg-white text-gray-500 border border-gray-200 hover:border-[#120524]"
              }`}
            >
              {f === "tous" ? "Tous" : f === "non_lus" ? `Non lus (${nonLusCount})` : "Lus"}
            </button>
          ))}
          <button
            onClick={fetchMessages}
            className="ml-auto px-4 py-2 rounded-full text-xs font-medium bg-white text-gray-500 border border-gray-200 hover:border-[#120524] transition-colors"
          >
            🔄 Actualiser
          </button>
        </div>

        {/* Liste messages */}
        {loading ? (
          <div className="text-center py-20 text-gray-300 text-sm">Chargement...</div>
        ) : messagesFiltres.length === 0 ? (
          <div className="text-center py-20 text-gray-300 text-sm">Aucun message</div>
        ) : (
          <div className="flex flex-col gap-4">
            {messagesFiltres.map((m) => (
              <div
                key={m.id}
                className={`bg-white rounded-2xl p-6 shadow-sm border flex flex-col gap-3 transition-all ${
                  m.lu ? "border-gray-100" : "border-orange-200"
                }`}
              >
                {/* En-tête */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 text-sm">{m.name}</p>
                      {!m.lu && (
                        <span className="text-xs bg-orange-100 text-orange-500 px-2 py-0.5 rounded-full">
                          Nouveau
                        </span>
                      )}
                    </div>
                    <a
                      href={`mailto:${m.email}`}
                      className="text-xs text-gray-400 hover:text-orange-400 transition-colors"
                    >
                      {m.email}
                    </a>
                  </div>
                  <p className="text-xs text-gray-300 whitespace-nowrap">
                    {new Date(m.created_at).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                {/* Message */}
                <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl px-4 py-3">
                  {m.message}
                </p>

                {/* Actions */}
                <div className="flex gap-3 pt-1">
                  <button
                    onClick={() => toggleLu(m.id, m.lu)}
                    className="text-xs px-4 py-2 rounded-full border border-gray-200 text-gray-500 hover:border-[#120524] hover:text-[#120524] transition-colors"
                  >
                    {m.lu ? "Marquer non lu" : "Marquer comme lu ✓"}
                  </button>
                  <a
                    href={`mailto:${m.email}?subject=Re: votre message`}
                    className="text-xs px-4 py-2 rounded-full border border-gray-200 text-gray-500 hover:border-orange-400 hover:text-orange-400 transition-colors"
                  >
                    Répondre ✉️
                  </a>
                  <button
                    onClick={() => supprimerMessage(m.id)}
                    className="text-xs px-4 py-2 rounded-full border border-red-100 text-red-400 hover:bg-red-50 transition-colors ml-auto"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}