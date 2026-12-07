import { useState } from "react";
export function StoryStorageNotice({
  status,
  notice,
  onReset,
}: {
  status: "ready" | "damaged" | "unavailable";
  notice: string | null;
  onReset: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      {notice && (
        <p className="adventure-notice" role="alert">
          {notice}
        </p>
      )}
      {status !== "ready" && (
        <div className="adventure-notice" role="alert">
          <p>
            {status === "damaged"
              ? "Deine Geschichten sind beschädigt oder gehören zu einer nicht unterstützten Version. Die gespeicherten Daten bleiben erhalten."
              : "Deine Geschichten konnten nicht geladen werden. Bitte erlaube den lokalen Speicherzugriff und lade die Seite neu."}
          </p>
          {status === "damaged" && (
            <>
              <button type="button" onClick={() => setConfirm(true)}>
                Beschädigte Geschichten zurücksetzen
              </button>
              {confirm && (
                <div role="group" aria-label="Zurücksetzen bestätigen">
                  <p>
                    Alle lokal gespeicherten Abenteuer-Geschichten
                    unwiderruflich entfernen?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirm(false);
                    }}
                  >
                    Zurücksetzen bestätigen
                  </button>
                  <button type="button" onClick={() => setConfirm(false)}>
                    Abbrechen
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}
