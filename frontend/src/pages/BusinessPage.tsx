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
    return <p className="text-neutral-500">Yükleniyor...</p>;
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
          <h2 className="text-lg font-semibold">{selectedClient.displayName} — Öneriler</h2>
          <button type="button" onClick={() => setView("list")} className="text-sm text-neutral-500 underline">
            Listeye dön
          </button>
        </div>
        {recommendationState === "loading" && <p className="text-neutral-500">Yükleniyor...</p>}
        {recommendationState === "incomplete" && (
          <p className="text-neutral-600 text-sm">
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
        <p className="text-sm text-neutral-500">{email}</p>
        <button type="button" onClick={handleLogout} className="text-sm text-neutral-500 underline">
          Çıkış Yap
        </button>
      </div>

      <button
        type="button"
        onClick={() => setView("form-create")}
        className="self-start bg-neutral-900 text-white rounded px-4 py-2 text-sm"
      >
        + Yeni Müşteri
      </button>

      {clients.length === 0 ? (
        <p className="text-neutral-500 text-sm">Henüz müşteri eklemediniz.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {clients.map((client) => (
            <div
              key={client.id}
              className="border border-neutral-200 rounded-lg p-3 bg-white flex items-center justify-between"
            >
              <span className="font-medium text-neutral-900">{client.displayName}</span>
              {confirmDeleteId === client.id ? (
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-neutral-600">Silinsin mi?</span>
                  <button
                    type="button"
                    onClick={() => handleDelete(client)}
                    className="text-red-600 font-medium underline"
                  >
                    Evet, sil
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="text-neutral-500 underline"
                  >
                    Vazgeç
                  </button>
                </div>
              ) : (
                <div className="flex gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => handleViewRecommendations(client)}
                    className="text-neutral-700 underline"
                  >
                    Öneriler
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedClient(client);
                      setView("form-edit");
                    }}
                    className="text-neutral-700 underline"
                  >
                    Düzenle
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(client.id)}
                    className="text-red-600 underline"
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
