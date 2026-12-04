"use client";

import { useEffect, useRef } from "react";
import { BarChart3 } from "@/components/icons";

const tickerSettings = {
  symbols: [
    { proName: "NSE:NIFTY", title: "NIFTY 50" },
    { proName: "BSE:SENSEX", title: "SENSEX" },
    { proName: "NSE:BANKNIFTY", title: "BANK NIFTY" },
  ],
  showSymbolLogo: false,
  colorTheme: "dark",
  isTransparent: true,
  displayMode: "compact",
  locale: "en",
};

export function MarketStrip() {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = widgetRef.current;
    if (!container) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.type = "text/javascript";
    script.text = JSON.stringify(tickerSettings);
    container.appendChild(script);

    return () => {
      script.remove();
      container.querySelectorAll("iframe").forEach((frame) => frame.remove());
    };
  }, []);

  return (
    <section className="market-strip" aria-label="Market indices">
      <div className="market-strip__inner page-shell">
        <div ref={widgetRef} className="market-strip__widget tradingview-widget-container">
          <div className="tradingview-widget-container__widget" />
          <div className="tradingview-widget-copyright">
            <a
              href="https://www.tradingview.com/markets/indices/quotes-major/"
              rel="noopener nofollow"
              target="_blank"
            >
              Market data by TradingView
            </a>
          </div>
        </div>
        <div className="market-strip__note">
          <BarChart3 size={27} />
          <span>
            <b>Market Updates</b>
            <small>Free feed · 15-minute delayed</small>
          </span>
        </div>
      </div>
    </section>
  );
}
