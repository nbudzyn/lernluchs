import { useState } from "react";
export function StoryStorageNotice({
  status,
  notice,
  unassigned,
  onReset,
}: {
  status: "ready" | "damaged" | "unavailable";
  notice: string | null;
  unassigned: number;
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
      {unassigned > 0 && (
        <p className="adventure-notice" role="status">
          {unassigned === 1
            ? "Eine gespeicherte Geschichte gehört zu einem Inhalt, den Lernluchs nicht mehr zuordnen kann. Ihre Daten bleiben unverändert erhalten; alle anderen Geschichten kannst du wie gewohnt weiterlesen."
            : `${unassigned} gespeicherte Geschichten gehören zu Inhalten, die Lernluchs nicht mehr zuordnen kann. Ihre Daten bleiben unverändert erhalten; alle anderen Geschichten kannst du wie gewohnt weiterlesen.`}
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
