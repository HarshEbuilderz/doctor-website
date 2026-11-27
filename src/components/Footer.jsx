import { Zap, Shield, CheckCircle2, Lock, FileCheck } from "lucide-react";

const patientLinks = [
  { label: "Find Doctors", href: "#specialties" },
  { label: "Ask Questions", href: "#top-cities" },
  { label: "Symptom Checker", href: "#specialties" },
];

const providerLinks = [
  { label: "Provider Console", href: "#" },
  { label: "Claim Profile", href: "#" },
  { label: "Analytics", href: "#" },
];

const resourceLinks = [
  { label: "Health Blog", href: "#health-blogs" },
  { label: "Treatment Costs", href: "#why-closestdoc" },
  { label: "Privacy Policy", href: "#" },
  { label: "HIPAA Notice", href: "#" },
];

const securityBadges = [
  { label: "HIPAA Ready", icon: Shield },
  { label: "ISO 27001 Ready", icon: CheckCircle2 },
  { label: "AES-256 Encrypted", icon: Lock },
  { label: "GDPR Compliant", icon: FileCheck },
];

const LinkColumn = ({ title, links, onAction }) => (
  <div>
    <h3 className="mb-3.5 text-sm font-bold text-white">{title}</h3>
    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            onClick={() => onAction?.(`Opened ${link.label}`)}
            className="text-sm text-slate-300 hover:text-[#ff8a70] transition-colors"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = ({ onAction }) => {
  return (
    <footer className="px-4 sm:px-6 pb-8 pt-4">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#1a1625] border border-[#2c253d] text-white p-8 sm:p-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10">
          <div>
            <h2 className="text-xl font-extrabold text-white">
              Closest<span className="text-[#e85d3f]">Doc</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Ultra-fast medical platform engineered for optimal performance and
              user experience.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#ff9b82]">
              <Zap size={13} className="fill-amber-400 text-amber-400" />
              Powered by eBuilderz Infotech
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Engineered by Naman Modi
            </p>
          </div>

          <LinkColumn
            title="For Patients"
            links={patientLinks}
            onAction={onAction}
          />
          <LinkColumn
            title="For Healthcare Providers"
            links={providerLinks}
            onAction={onAction}
          />
          <LinkColumn
            title="Resources"
            links={resourceLinks}
            onAction={onAction}
          />
        </div>

        <div className="pt-8 text-center">
          <h3 className="text-sm font-bold text-white mb-3">
            Security &amp; Compliance
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            {securityBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-200"
                >
                  <Icon size={12} className="text-[#ff8a70]" />
                  {badge.label}
                </span>
              );
            })}
          </div>

          <p className="max-w-2xl mx-auto text-xs leading-relaxed text-slate-400">
            Your privacy and security are our top priority. All patient data is
            encrypted with AES-256 and transmitted via TLS 1.3. We comply with
            HIPAA, GDPR, and ISO 27001:2022 standards.
          </p>

          <p className="mt-5 text-xs text-slate-400">
            © 2026 eBuilderz Infotech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
