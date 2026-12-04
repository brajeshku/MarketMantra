import Image from "next/image";
import { ArrowRight, MapPin, Telegram } from "@/components/icons";
import { BrandMark } from "@/components/brand-mark";
import { contactDetails } from "@/data/site-content";
import { publicAsset } from "@/lib/public-asset";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-brand">
          <BrandMark compact />
          <p>
            Learn the market with clarity, practice and a thoughtful approach
            to risk.
          </p>
          <div className="social-links">
            <a
              href="https://www.instagram.com/marketmantrawealthorbit?lqvp=cHFzaG1ibXoyeDZu&utm_source=qr"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              ig
            </a>
            <a href="#stories" aria-label="Facebook">
              f
            </a>
            <a href="#stories" aria-label="YouTube">
              ▶
            </a>
            <a href="#stories" aria-label="LinkedIn">
              in
            </a>
            <a
              href="https://t.me/Market_mantra_wOrbit"
              aria-label="Telegram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Telegram size={13} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <b>Explore</b>
          <a href="#about">About us</a>
          <a href="#courses">Courses</a>
          <a href="#approach">Our approach</a>
          <a href="#stories">Student stories</a>
        </div>

        <div className="footer-column">
          <b>Get in touch</b>
          <a href={contactDetails.primaryPhoneHref}>
            {contactDetails.primaryPhone}
          </a>
          <a href={contactDetails.secondaryPhoneHref}>
            {contactDetails.secondaryPhone}
          </a>
          <a href={contactDetails.tertiaryPhoneHref}>
            {contactDetails.tertiaryPhone}
          </a>
          <a href={contactDetails.emailHref}>{contactDetails.email}</a>
          <a
            href={contactDetails.locationHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Market Mantra location in Google Maps"
          >
            {contactDetails.location}
          </a>
        </div>

        <div className="footer-column footer-location">
          <b>Find our institute</b>
          <a
            className="footer-map-card"
            href={contactDetails.locationHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Market Mantra institute location in Google Maps"
          >
            <Image
              src={publicAsset("/location-map-preview.png")}
              alt="Map preview of the institute location"
              fill
              sizes="(max-width: 580px) 46vw, (max-width: 1120px) 45vw, 260px"
            />
            <span className="footer-map-card__label">
              <MapPin size={13} />
              Open in Google Maps
              <ArrowRight size={13} />
            </span>
          </a>
        </div>
      </div>

      <div className="page-shell footer-bottom">
        <span>© 2026 Market Mantra WealthOrbit. All rights reserved.</span>
        <span>
          <a href="#enquire">Terms</a>
          <a href="#enquire">Privacy</a>
          <a href="#enquire">Disclaimer</a>
        </span>
      </div>
      <div className="page-shell footer-disclaimer">
        Educational content only. Market information is illustrative in this
        prototype and is not investment advice. Securities market investments
        are subject to market risks. Review all relevant documents before
        investing.
      </div>
    </footer>
  );
}
