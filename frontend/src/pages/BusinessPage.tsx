import { useEffect, useState } from "react";
import {
  fetchCurrentEmail,
  logout,
  listClients,
  createClient,
  updateClient,
  deleteClient,
  getClientRecommendations,
} from "../services/businessApi";
import type { Client, ClientInput } from "../types/client";
import type { Recommendation } from "../types/recommendation";
import { BusinessAuthForm } from "../components/BusinessAuthForm";
import { ClientForm } from "../components/ClientForm";
import { RecommendationCards } from "../components/RecommendationCards";

type AuthState = "checking" | "guest" | "authenticated";
type View = "list" | "form-create" | "form-edit" | "recommendations";

export function BusinessPage() {
  const [authState, setAuthState] = useState<AuthState>("checking");
  const [email, setEmail] = useState<string | null>(null);
  const [view, setView] = useState<View>("list");
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [recommendationState, setRecommendationState] = useState<"loading" | "incomplete" | "ready">(
    "loading"
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  useEffect(() => {
    fetchCurrentEmail().then((authedEmail) => {
      if (authedEmail) {
        setEmail(authedEmail);
        setAuthState("authenticated");
      } else {
        setAuthState("guest");
      }
    });
  }, []);

  useEffect(() => {
    if (authState === "authenticated") {
      refreshClients();
    }
  }, [authState]);

  function refreshClients() {
    listClients().then(setClients);
  }

  function handleAuthenticated(authedEmail: string) {
    setEmail(authedEmail);
    setAuthState("authenticated");
  }

  async function handleLogout() {
    await logout();
    setAuthState("guest");
    setEmail(null);
    setClients([]);
  }

  async function handleCreate(input: ClientInput) {
    await createClient(input);
    refreshClients();
    setView("list");
  }

  async function handleUpdate(input: ClientInput) {
    if (!selectedClient) return;
    await updateClient(selectedClient.id, input);
    refreshClients();
    setView("list");
  }

  async function handleDelete(client: Client) {
    await deleteClient(client.id);
    setConfirmDeleteId(null);
    refreshClients();
  }

  async function handleViewRecommendations(client: Client) {
    setSelectedClient(client);
    setView("recommendations");
    setRecommendationState("loading");
    const result = await getClientRecommendations(client.id);
    if (result) {
      setRecommendation(result);
      setRecommendationState("ready");
    } else {
      setRecommendationState("incomplete");
    }
  }

  if (authState === "checking") {
    return <p className="text-muted">Yükleniyor...</p>;
  }

  if (authState === "guest") {
    return <BusinessAuthForm onAuthenticated={handleAuthenticated} />;
  }

  if (view === "form-create") {
    return <ClientForm onSubmit={handleCreate} onCancel={() => setView("list")} />;
  }

  if (view === "form-edit" && selectedClient) {
    return (
      <ClientForm initial={selectedClient} onSubmit={handleUpdate} onCancel={() => setView("list")} />
    );
  }

  if (view === "recommendations" && selectedClient) {
    return (
      <div className="w-full max-w-2xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-cream">{selectedClient.displayName} — Öneriler</h2>
          <button type="button" onClick={() => setView("list")} className="text-sm text-muted hover:text-gold-soft underline transition-colors">
            Listeye dön
          </button>
        </div>
        {recommendationState === "loading" && <p className="text-muted">Yükleniyor...</p>}
        {recommendationState === "incomplete" && (
          <p className="text-muted text-sm">
            Öneri üretmek için bu müşterinin vücut tipi, cilt tonu ve saç rengi bilgileri eksik.
            Müşteriyi düzenleyerek tamamlayın.
          </p>
        )}
        {recommendationState === "ready" && recommendation && <RecommendationCards data={recommendation} />}
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{email}</p>
        <button type="button" onClick={handleLogout} className="text-sm text-muted hover:text-gold-soft underline transition-colors">
          Çıkış Yap
        </button>
      </div>

      <button
        type="button"
        onClick={() => setView("form-create")}
        className="self-start bg-gold text-ink font-medium rounded-md px-4 py-2 text-sm hover:bg-gold-soft transition-colors"
      >
        + Yeni Müşteri
      </button>

      {clients.length === 0 ? (
        <p className="text-muted text-sm">Henüz müşteri eklemediniz.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {clients.map((client) => (
            <div
              key={client.id}
              className="border border-border rounded-xl p-4 bg-surface flex items-center justify-between"
            >
              <span className="font-medium text-cream">{client.displayName}</span>
              {confirmDeleteId === client.id ? (
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-muted">Silinsin mi?</span>
                  <button
                    type="button"
                    onClick={() => handleDelete(client)}
                    className="text-red-400 font-medium underline"
                  >
                    Evet, sil
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="text-muted underline"
                  >
                    Vazgeç
                  </button>
                </div>
              ) : (
                <div className="flex gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => handleViewRecommendations(client)}
                    className="text-gold-soft hover:text-gold underline transition-colors"
                  >
                    Öneriler
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedClient(client);
                      setView("form-edit");
                    }}
                    className="text-muted hover:text-cream underline transition-colors"
                  >
                    Düzenle
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(client.id)}
                    className="text-red-400 hover:text-red-300 underline transition-colors"
                  >
                    Sil
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
