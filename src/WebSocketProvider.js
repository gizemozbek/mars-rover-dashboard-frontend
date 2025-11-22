import React, { createContext, useContext, useEffect, useRef, useState } from "react";

//Context oluştur
const WebSocketContext = createContext(null);

//Dışarıdan kullanmak için hook
export const useWebSocket = () => useContext(WebSocketContext);

//Provider component
export const WebSocketProvider = ({ children }) => {
  const [sensorData, setSensorData] = useState(null); //Canlı sensör verisi sensorData state'i ile tutulacak
  const socketRef = useRef(null); //WebSocket bağlantısı

  //WebSocket bağlantısı
  useEffect(() => {
    const WS_URL = "ws://BACKEND_ADRESI/ws/react_client_1"; //Websocket adresi backendcilerden alınıp değiştirilecek 

    const socket = new WebSocket(WS_URL);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("✅ WebSocket bağlantısı açıldı");
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log("📡 Sunucudan gelen veri:", data);
        setSensorData(data);
      } catch (err) {
        console.error("Gelen mesaj JSON değil ya da parse edilemedi:", err);
      }
    };

    socket.onerror = (error) => {
      console.error("WebSocket hatası:", error);
    };

    socket.onclose = () => {
      console.log("🔌 WebSocket bağlantısı kapandı");
    };

    return () => {
      console.log("Cleanup: WebSocket kapatılıyor.");
      socket.close();
    };
  }, []);

  //KOMUT GÖNDEREN FONKSİYON
  const sendCommand = (commandObject) => {
    const socket = socketRef.current;

    if (!socket) {
      console.warn("WebSocket henüz oluşmamış");
      return;
    }

    if (socket.readyState !== WebSocket.OPEN) {
      console.warn("WebSocket açık değil, komut gönderilemedi");
      return;
    }

    try {
      const payload = JSON.stringify(commandObject);
      socket.send(payload);
      console.log("📤 Komut gönderildi:", payload);
    } catch (err) {
      console.error("Komut JSON'a çevrilirken hata:", err);
    }
  };

  //Provider'ın dışarıya verdiği şeyler
  const value = {
    sensorData,
    sendCommand,
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
};
