import { useEffect, useState } from "react";

const STORAGE_KEY = "precerto_popup_dismissed";
const DELAY_MS = 3000;

export function ImersaoPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Imersão Preço Certo"
      style={{ fontFamily: "'Inter', sans-serif" }}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={dismiss}
        aria-hidden="true"
      />

      {/* Card */}
      <div
        className="relative w-full max-w-md rounded-sm overflow-hidden shadow-2xl"
        style={{ background: "#2D1A0E", border: "1px solid rgba(193,122,60,0.4)" }}
      >
        {/* Barra superior accent */}
        <div style={{ background: "#C17A3C", height: "3px" }} />

        <div className="p-7">
          {/* Badge evento */}
          <p
            className="text-center mb-5"
            style={{
              fontSize: "10px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#C17A3C",
              border: "1px solid rgba(193,122,60,0.4)",
              padding: "6px 16px",
              display: "inline-block",
              width: "100%",
            }}
          >
            10 de Junho · Imersivo Presencial · BH
          </p>

          {/* Headline */}
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.9rem",
              fontWeight: 600,
              color: "#F5EDE0",
              lineHeight: 1.2,
              marginBottom: "8px",
            }}
          >
            Você sabe tudo sobre o seu serviço.
          </h2>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.9rem",
              fontWeight: 600,
              fontStyle: "italic",
              color: "#C17A3C",
              lineHeight: 1.2,
              marginBottom: "20px",
            }}
          >
            Mas não sabe quanto cobrar por ele.
          </h2>

          <p
            style={{
              fontSize: "0.88rem",
              color: "#F0E0C4",
              opacity: 0.85,
              lineHeight: 1.65,
              marginBottom: "28px",
            }}
          >
            Imersão presencial de um dia inteiro para profissionais liberais
            que querem precificar com método, falar o preço sem gaguejar e{" "}
            <strong style={{ color: "#F5EDE0" }}>aumentar o lucro</strong>.
          </p>

          {/* Preço destaque */}
          <div
            className="flex items-center justify-between mb-6"
            style={{
              background: "rgba(193,122,60,0.12)",
              border: "1px solid rgba(193,122,60,0.3)",
              borderRadius: "2px",
              padding: "14px 20px",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "9px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "#C17A3C",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                1º Lote — Por tempo limitado
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "2.4rem",
                  fontWeight: 700,
                  color: "#F5EDE0",
                  lineHeight: 1,
                }}
              >
                <sup style={{ fontSize: "1rem", fontWeight: 400, verticalAlign: "super" }}>R$</sup>
                450
              </span>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ fontSize: "0.78rem", color: "#F0E0C4", opacity: 0.5 }}>
                Próximo lote
              </span>
              <br />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "1.2rem",
                  color: "#F0E0C4",
                  opacity: 0.45,
                  textDecoration: "line-through",
                }}
              >
                R$ 550
              </span>
            </div>
          </div>

          {/* CTA */}
          <a
            href="https://precifique.flaviabaroni.com.br"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              textAlign: "center",
              background: "#C17A3C",
              color: "#fff",
              fontSize: "0.82rem",
              fontWeight: 600,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "15px 24px",
              borderRadius: "2px",
              marginBottom: "12px",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.background = "#A86530")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.background = "#C17A3C")}
          >
            Conhecer a imersão completa
          </a>

          <p
            style={{
              textAlign: "center",
              fontSize: "0.75rem",
              color: "#F0E0C4",
              opacity: 0.4,
            }}
          >
            Apenas 24 vagas · 10 de Junho · BH
          </p>
        </div>

        {/* Botão fechar */}
        <button
          onClick={dismiss}
          aria-label="Fechar"
          style={{
            position: "absolute",
            top: "14px",
            right: "16px",
            background: "transparent",
            border: "none",
            color: "#F0E0C4",
            opacity: 0.4,
            fontSize: "1.2rem",
            cursor: "pointer",
            lineHeight: 1,
            padding: "4px",
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
