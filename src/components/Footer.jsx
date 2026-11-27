
import React from "react";
import {
  Zap,
  Shield,
  CheckCircle2,
  Lock,
  FileCheck,
} from "lucide-react";

const Footer = () => {
  const patientLinks = [
    { label: "Find Doctors", href: "#" },
    { label: "Ask Questions", href: "#" },
    { label: "Symptom Checker", href: "#" },
  ];

  const providerLinks = [
    { label: "Provider Console", href: "#" },
    { label: "Claim Profile", href: "#" },
    { label: "Analytics", href: "#" },
  ];

  const resourceLinks = [
    { label: "Health Blog", href: "#" },
    { label: "Treatment Costs", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "HIPAA Notice", href: "#" },
  ];

  const securityBadges = [
    {
      label: "HIPAA Ready",
      icon: Shield,
      color: "text-blue-400",
      border: "border-blue-700",
      bg: "bg-blue-950/50",
    },
    {
      label: "ISO 27001 Ready",
      icon: CheckCircle2,
      color: "text-emerald-400",
      border: "border-emerald-700",
      bg: "bg-emerald-950/50",
    },
    {
      label: "AES-256 Encrypted",
      icon: Lock,
      color: "text-purple-400",
      border: "border-purple-700",
      bg: "bg-purple-950/50",
    },
    {
      label: "GDPR Compliant",
      icon: FileCheck,
      color: "text-amber-400",
      border: "border-amber-700",
      bg: "bg-amber-950/50",
    },
  ];

  const LinkColumn = ({ title, links }) => (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-white">
        {title}
      </h3>

      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-slate-300 transition-colors duration-200 hover:text-blue-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="w-full bg-[#101827] px-6 py-9 text-white sm:px-10">
      <div className="mx-auto max-w-[1600px]">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand Section */}
          <div>
            <h2 className="mb-5 text-base font-bold text-white">
              ClosestDoc
            </h2>

            <p className="mb-4 max-w-[330px] text-sm leading-[1.6] text-slate-300">
              Ultra-fast medical platform engineered for optimal
              performance and user experience.
            </p>

            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-blue-950/80 px-3 py-1.5 text-xs font-medium text-blue-400">
              <Zap size={14} className="fill-yellow-400 text-yellow-400" />
              Powered by eBuilderz Infotech
            </div>

            <p className="mt-1 text-xs text-slate-400">
              Engineered by Naman Modi
            </p>
          </div>

          {/* Patient Links */}
          <LinkColumn
            title="For Patients"
            links={patientLinks}
          />

          {/* Healthcare Providers */}
          <LinkColumn
            title="For Healthcare Providers"
            links={providerLinks}
          />

          {/* Resources */}
          <LinkColumn
            title="Resources"
            links={resourceLinks}
          />

        </div>

        {/* Divider */}
        <div className="my-8 border-t border-slate-700" />

        {/* Security Section */}
        <div className="flex flex-col items-center text-center">

          <h3 className="mb-3 text-m font-semibold text-white">
            Security &amp; Compliance
          </h3>

          {/* Security Badges */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            {securityBadges.map((badge) => {
              const Icon = badge.icon;

              return (
                <div
                  key={badge.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border ${badge.border} ${badge.bg} px-2.5 py-1 text-xs font-medium ${badge.color}`}
                >
                  <Icon size={12} />
                  {badge.label}
                </div>
              );
            })}
          </div>

          {/* Security Description */}
          <p className="max-w-[680px] text-xs leading-[1.5] text-slate-400">
            Your privacy and security are our top priority. All patient
            data is encrypted with AES-256 and transmitted via TLS 1.3.
            We comply with HIPAA, GDPR, and ISO 27001:2022 standards.
          </p>

        </div>

        {/* Copyright */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-400">
            © 2026 eBuilderz Infotech. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
