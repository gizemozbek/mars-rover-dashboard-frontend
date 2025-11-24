import React from 'react';

import { useWebSocket } from './WebSocketProvider';

const ControlPanel = () => {
    // DEĞİŞİKLİK : Context yerine hook kullan ve fonksiyonun adı 'sendCommand' olsun
    const { sendCommand } = useWebSocket() || {};
    // || {} uygulama çökmesin diye

    const handleMotorMove = (motorId, yon) => {
        // PDF'teki İstenen JSON Formatı
        const komutPaketi = {
            "hedef": "rpi_1",
            "komut": yon,      // "ileri" veya "geri"
            "motor_id": motorId, // 1 veya 2
            "adim": 100
        };

        console.log("Hazırlanan Paket:", komutPaketi);


        if (sendCommand) {
            sendCommand(komutPaketi);

        } else {
            console.warn("Bağlantı yok! sendCommand fonksiyonu bulunamadı.");
            alert("Sunucu bağlantısı henüz kurulmadı!");
        }
    };

    return (
        <div style={{ padding: '20px', backgroundColor: '#f4f4f4', border: '2px solid #333', marginTop: '20px', borderRadius: '10px' }}>
            <h2 style={{ textAlign: 'center' }}>🕹️ Rover Kontrol Paneli</h2>

            <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {/* Motor 1 Grubu */}
                <div style={{ padding: '15px', border: '1px solid #ccc', background: 'white', borderRadius: '8px', textAlign: 'center' }}>
                    <h3>Motor 1 (Sol)</h3>
                    <button
                        onClick={() => handleMotorMove(1, "ileri")}
                        style={{ padding: '10px 25px', background: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px', fontSize: '16px' }}>
                        İLERİ ⬆️
                    </button>
                    <button
                        onClick={() => handleMotorMove(1, "geri")}
                        style={{ padding: '10px 25px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}>
                        GERİ ⬇️
                    </button>
                </div>

                {/* Motor 2 Grubu */}
                <div style={{ padding: '15px', border: '1px solid #ccc', background: 'white', borderRadius: '8px', textAlign: 'center' }}>
                    <h3>Motor 2 (Sağ)</h3>
                    <button
                        onClick={() => handleMotorMove(2, "ileri")}
                        style={{ padding: '10px 25px', background: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px', fontSize: '16px' }}>
                        İLERİ ⬆️
                    </button>
                    <button
                        onClick={() => handleMotorMove(2, "geri")}
                        style={{ padding: '10px 25px', background: '#e67e22', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}>
                        GERİ ⬇️
                    </button>
                </div>
            </div>
            <p style={{ marginTop: '15px', fontSize: '12px', textAlign: 'center', color: '#666' }}>

            </p>
        </div>
    );
};

export default ControlPanel;