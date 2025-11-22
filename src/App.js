import React from "react";
import { useWebSocket } from "./WebSocketProvider";

function App() {
  const { sensorData, sendCommand } = useWebSocket();

  const handleTestCommand = () => {
    sendCommand({
      hedef: "rpi_1",
      komut: "ileri",
      motor_id: 1,
      adim: 100,
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 16px",
        background:
          "radial-gradient(circle at top left, #e7fff3 0, #f4faf7 40%, #f7fbff 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
      }}
    >
      {/*Ana kart*/}
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          background: "rgba(255, 255, 255, 0.92)",
          borderRadius: "28px",
          boxShadow: "0 26px 70px rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
          border: "1px solid rgba(209, 250, 229, 0.8)",
        }}
      >
        {/*Header*/}
        <div
          style={{
            padding: "20px 32px",
            background:
              "linear-gradient(120deg, rgba(187, 247, 208, 0.9), rgba(167, 243, 208, 0.9), rgba(191, 219, 254, 0.85))",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(209, 250, 229, 0.9)",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#047857",
                marginBottom: "4px",
              }}
            >
              MARS ROVER
            </div>
            <h1
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#065f46",
                margin: 0,
              }}
            >
              Canlı Dashboard
            </h1>
            <div
              style={{
                fontSize: "13px",
                color: "#047857",
                opacity: 0.9,
                marginTop: "4px",
              }}
            >
              • Canlı izleme &amp; kontrol
            </div>
          </div>
        </div>

        {/*İçerik*/}
        <div
          style={{
            padding: "24px 28px 26px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)",
            gap: "24px",
          }}
        >
          {/*Sol: sensör verisi kartı*/}
          <div
            style={{
              borderRadius: "18px",
              border: "1px solid rgba(209, 213, 219, 0.6)",
              background: "linear-gradient(145deg, #f9fafb, #f0fdf4)",
              padding: "18px 18px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "999px",
                    background:
                      "radial-gradient(circle at 30% 30%, #a7f3d0, #4ade80)",
                    boxShadow: "0 0 0 4px rgba(187, 247, 208, 0.7)",
                  }}
                />
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: "15px",
                    color: "#064e3b",
                  }}
                >
                  Canlı Sensör Verisi
                </span>
              </div>
              <span
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                }}
              >
                JSON Preview
              </span>
            </div>

            <div
              style={{
                borderRadius: "14px",
                background: "#020617",
                padding: "16px 18px",
                color: "#e5e7eb",
                fontFamily: "SFMono-Regular, Menlo, Monaco, monospace",
                fontSize: "13px",
                minHeight: "150px",
                display: "flex",
                alignItems: "flex-start",
                border: "1px dashed rgba(148, 163, 184, 0.5)",
              }}
            >
              {sensorData ? (
                <pre
                  style={{
                    margin: 0,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}
                >
                  {JSON.stringify(sensorData, null, 2)}
                </pre>
              ) : (
                <span style={{ opacity: 0.85 }}>
                  Henüz veri yok. WebSocket üzerinden sensör akışı bekleniyor…
                </span>
              )}
            </div>
          </div>

          {/* Sağ: kontrol paneli */}
          <div
            style={{
              borderRadius: "18px",
              border: "1px solid rgba(209, 213, 219, 0.6)",
              background:
                "linear-gradient(145deg, #f0fdf4 0%, #ecfdf5 40%, #e0f2fe 100%)",
              padding: "18px 18px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "18px", 
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  marginBottom: "6px",
                  fontSize: "16px",
                  color: "#064e3b",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "18px" }}>🕹</span>
                <span>Kontrol Paneli</span>
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  color: "#4b5563",
                  lineHeight: 1.5,
                }}
              >
                Test amaçlı, RPi&apos;ye <b>&quot;Motor 1 ileri&quot;</b> komutu
                göndermek için butona tıklayabilirsin.
              </p>
            </div>

            {/*Buton*/} 
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "8px",
              }}
            >
              <button
                onClick={handleTestCommand}
                style={{
                  padding: "11px 18px",
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "white",
                  background:
                    "linear-gradient(135deg, #22c55e 0%, #16a34a 40%, #14b8a6 100%)",
                  boxShadow: "0 14px 30px rgba(16, 185, 129, 0.35)",
                  transition:
                    "transform 0.15s ease-out, box-shadow 0.15s ease-out",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow =
                    "0 18px 40px rgba(16, 185, 129, 0.42)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 14px 30px rgba(16, 185, 129, 0.35)";
                }}
              >
                Motor 1 İleri Komutu Gönder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
