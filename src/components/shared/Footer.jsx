import { Link } from "react-router";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone, FiClock } from "react-icons/fi";
import Logo from "./Logo";
import { BUSINESS_HOURS } from "../../utils/constants";

const socials = [
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaXTwitter, href: "https://x.com", label: "X" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
];

const Footer = () => (
  <footer className="bg-neutral text-neutral-content">
    <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-4">
        <Logo light />
        <p className="text-sm text-neutral-content/70">
          Decor for homes and ceremonies, from studio consultation to on-site setup, booked online.
        </p>
        <div className="flex gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full bg-neutral-content/10 transition hover:bg-primary"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-4 font-display text-lg">Explore</h4>
        <ul className="space-y-2 text-sm text-neutral-content/70">
          <li><Link className="hover:text-accent" to="/services">Services</Link></li>
          <li><Link className="hover:text-accent" to="/decorators">Decorators</Link></li>
          <li><Link className="hover:text-accent" to="/coverage">Service Coverage</Link></li>
          <li><Link className="hover:text-accent" to="/about">About Us</Link></li>
          <li><Link className="hover:text-accent" to="/contact">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="mb-4 font-display text-lg">Contact</h4>
        <ul className="space-y-3 text-sm text-neutral-content/70">
          <li className="flex gap-3"><FiMapPin className="mt-0.5 shrink-0 text-accent" /> House 12, Road 5, GEC Circle, Chattogram 4000</li>
          <li className="flex gap-3"><FiPhone className="mt-0.5 shrink-0 text-accent" /> +880 1700-000000</li>
          <li className="flex gap-3"><FiMail className="mt-0.5 shrink-0 text-accent" /> hello@styledecor.com</li>
        </ul>
      </div>

      <div>
        <h4 className="mb-4 font-display text-lg">Working Hours</h4>
        <ul className="space-y-3 text-sm text-neutral-content/70">
          {BUSINESS_HOURS.map((h) => (
            <li key={h.day} className="flex gap-3">
              <FiClock className="mt-0.5 shrink-0 text-accent" />
              <span>
                <span className="block text-neutral-content">{h.day}</span>
                {h.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="border-t border-neutral-content/10">
      <p className="container-x py-5 text-center text-xs text-neutral-content/60">
        © {new Date().getFullYear()} StyleDecor. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
