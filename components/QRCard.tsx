import Card from "./Card";

interface QRCardProps {
  name: string;
  code: string;
  qr: string; // DataURL generado por tu backend
}

export default function QRCard({ name, code, qr }: QRCardProps) {
  
  function downloadQR() {
    const link = document.createElement("a");
    link.href = qr;
    link.download = `${code}.png`;
    link.click();
  }

  return (
    <Card title={name}>
      <div style={{ textAlign: "center" }}>
        <img 
          src={qr} 
          alt={`QR de ${name}`} 
          style={{ width: "180px", marginBottom: "10px" }}
        />

        <p><strong>Código:</strong> {code}</p>

        <button onClick={downloadQR} className="btn">
          Descargar QR
        </button>
      </div>
    </Card>
  );
}
