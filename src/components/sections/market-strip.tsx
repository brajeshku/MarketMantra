"use client";

import { useEffect, useRef } from "react";
import { BarChart3 } from "@/components/icons";

const tickerSettings = {
  symbols: [
    { proName: "BSE:SENSEX", title: "SENSEX" },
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
        <div className="market-strip__indices">
          <a
            className="market-strip__quote-link"
            href="https://www.tradingview.com/symbols/NSE-NIFTY/"
            rel="noopener noreferrer"
            target="_blank"
            aria-label="Open the NIFTY 50 quote on TradingView"
          >
            <b>NIFTY 50</b>
            <small>View quote on TradingView ↗</small>
          </a>
          <div ref={widgetRef} className="market-strip__widget tradingview-widget-container">
            <div className="tradingview-widget-container__widget" />
            <div className="tradingview-widget-copyright">
              <a
                href="https://www.tradingview.com/symbols/BSE-SENSEX/"
                rel="noopener nofollow"
                target="_blank"
              >
                Sensex data by TradingView
              </a>
            </div>
          </div>
          <a
            className="market-strip__quote-link"
            href="https://www.tradingview.com/symbols/NSE-BANKNIFTY/"
            rel="noopener noreferrer"
            target="_blank"
            aria-label="Open the Bank Nifty quote on TradingView"
          >
            <b>BANK NIFTY</b>
            <small>View quote on TradingView ↗</small>
          </a>
        </div>
        <div className="market-strip__note">
          <BarChart3 size={27} />
          <span>
            <b>Market Updates</b>
            <small>Sensex delayed · NSE quotes open on TradingView</small>
          </span>
        </div>
      </div>
    </section>
  );
}
