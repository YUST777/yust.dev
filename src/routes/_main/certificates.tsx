import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { X } from "lucide-react";

import { SITE_URL, buildRouteHead, jsonLdString, webPageSchema } from "@/lib/seo";

const TITLE = "Certificates & Credentials | Yousef Mohammed Salah";
const DESCRIPTION =
  "Browse Yousef Mohammed Salah's official certificates and credentials across AI, cybersecurity, hackathons, and software engineering.";

const certificatesPageSchema = webPageSchema({
  url: `${SITE_URL}/certificates`,
  name: TITLE,
  description: DESCRIPTION,
  type: "CollectionPage",
});

export const Route = createFileRoute("/_main/certificates")({
  head: () => {
    const base = buildRouteHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/certificates",
      image: `${SITE_URL}/static/images/og/certificates.jpg`,
    });

    return {
      ...base,
      links: [
        ...(base.links || []),
        ...certificatePreviews.map((cert) => ({
          rel: "preload",
          as: "image",
          href: cert.image,
        })),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdString(certificatesPageSchema),
        },
      ],
    };
  },
  component: CertificatesPage,
});

type CertificatePreview = {
  id: string;
  title: string;
  detail: string;
  issuer: string;
  issued: string;
  image: string;
  tall?: boolean;
  accent: string;
};

// Awards run from best result down; the other groups run newest first.
const certificateGroups: { name: string; certificates: CertificatePreview[] }[] = [
  {
    name: "Awards",
    certificates: [
      {
        id: "genovate-2026-creativa-alexandria",
        title: "GENOVATE 2026 Hackathon",
        detail: "1st place, EdTech track",
        issuer: "Creativa Hub Alexandria",
        issued: "Nov 2026",
        image: "/certi/genovate-2026-creativa.webp",
        accent: "from-amber-400/20 to-yellow-400/5",
      },
      {
        id: "egypt-hackathon-2nd-place",
        title: "Egypt Hackathon 4.0",
        detail: "2nd place of 120 teams",
        issuer: "Horus University",
        issued: "Feb 2026",
        image: "/certi/egypt-hackathon-2nd-place.webp",
        accent: "from-blue-400/20 to-indigo-400/5",
      },
      {
        id: "luxsai-ai-hackathon",
        title: "LUXSAI AI Hackathon",
        detail: "3rd place",
        issuer: "Horus University",
        issued: "Mar 2026",
        image: "/certi/luxsai-ai-hackathon-winner.webp",
        accent: "from-purple-400/20 to-indigo-400/5",
      },
      {
        id: "horus-university-excellence",
        title: "Sustainable Innovation Summit",
        detail: "3rd place nationwide",
        issuer: "Horus University",
        issued: "Aug 2025",
        image: "/certi/horus-university-excellence.webp",
        accent: "from-sky-400/20 to-blue-400/5",
      },
      {
        id: "ecpc-2026-qualifications",
        title: "ECPC 2026 Qualifications",
        detail: "Honorable mention",
        issuer: "ICPC Foundation",
        issued: "Aug 2026",
        image: "/certi/ecpc-2026-qualifications.webp",
        accent: "from-amber-400/20 to-orange-400/5",
      },
    ],
  },
  {
    name: "Summer training",
    certificates: [
      {
        id: "iti-applied-ai-level-2",
        title: "Applied AI Development, Level 2",
        detail: "96 hours: vision, NLP, LLMs, RAG",
        issuer: "ITI",
        issued: "Sep 2026",
        image: "/certi/iti-applied-ai-level-2.webp",
        tall: true,
        accent: "from-red-500/20 to-rose-400/5",
      },
      {
        id: "iti-ai-ml-course",
        title: "AI & Machine Learning Foundations",
        detail: "90 hours",
        issuer: "ITI",
        issued: "Sep 2026",
        image: "/certi/iti-ai-ml-course.webp",
        tall: true,
        accent: "from-red-500/20 to-rose-400/5",
      },
      {
        id: "nvidia-building-rag-agents-llms",
        title: "Building RAG Agents with LLMs",
        detail: "Certificate of competency",
        issuer: "NVIDIA",
        issued: "Aug 2026",
        image: "/certi/nvidia-rag-agents-llms.webp",
        accent: "from-emerald-400/20 to-green-400/5",
      },
    ],
  },
  {
    name: "Participation",
    certificates: [
      {
        id: "icpc-hue-appreciation",
        title: "ICPC HUE Community",
        detail: "Co-founder & contestant",
        issuer: "Horus University",
        issued: "Oct 2026",
        image: "/certi/icpc-hue-appreciation.webp",
        accent: "from-blue-400/20 to-yellow-400/5",
      },
      {
        id: "reclaim-innovate-build-2026",
        title: "Reclaim, Innovate, Build 2026",
        detail: "Waste management competition",
        issuer: "Horus University",
        issued: "Sep 2026",
        image: "/certi/reclaim-innovate-build-2026.webp",
        tall: true,
        accent: "from-orange-400/20 to-amber-400/5",
      },
      {
        id: "luxsai-ai-summit",
        title: "LUXSAI AI Hackathon",
        detail: "Participation",
        issuer: "Luxor University",
        issued: "Mar 2026",
        image: "/certi/luxsai-ai-summit-luxor.webp",
        accent: "from-violet-400/20 to-fuchsia-400/5",
      },
      {
        id: "gdg-delta-hackathon",
        title: "Egypt Hackathon 4.0",
        detail: "Participation",
        issuer: "Google Developer Groups Delta",
        issued: "Feb 2026",
        image: "/certi/gdg-delta-hackathon-4.webp",
        accent: "from-blue-400/20 to-sky-400/5",
      },
      {
        id: "sustainable-innovation-summit",
        title: "Sustainable Innovation Summit",
        detail: "Participation",
        issuer: "Tanta University",
        issued: "Aug 2025",
        image: "/certi/tanta-sustainable-innovation-summit.webp",
        accent: "from-emerald-400/20 to-teal-400/5",
      },
    ],
  },
];

const certificatePreviews = certificateGroups.flatMap((group) => group.certificates);

function CertificatesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreenCert, setFullscreenCert] = useState<CertificatePreview | null>(null);

  const selectedCertificate = certificatePreviews[activeIndex];

  useEffect(() => {
    // Warm-preload all certificate images in browser GPU texture memory
    certificatePreviews.forEach((cert) => {
      const img = new Image();
      img.src = cert.image;
    });
  }, []);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const swipeThreshold = 40;
    if (info.offset.x < -swipeThreshold && activeIndex < certificatePreviews.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (info.offset.x > swipeThreshold && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-38 space-y-8 sm:space-y-12 pb-40 sm:pb-32 overflow-x-clip">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-white">Certificates</h1>
      </div>

      <div className="grid items-stretch gap-3 sm:gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:gap-14">
        {/* Desktop Grid Layout */}
        <section aria-label="Certificate folders grid" className="hidden lg:block lg:space-y-14">
          {certificateGroups.map((group) => (
            <div key={group.name}>
              <h2 className="mb-8 text-lg font-medium text-zinc-300">{group.name}</h2>
              <div className="grid grid-cols-3 gap-x-7 gap-y-10">
                {group.certificates.map((certificate) => (
                  <CertificateFolder
                    key={certificate.id}
                    certificate={certificate}
                    isOpen={certificate === selectedCertificate}
                    onActivate={() => setActiveIndex(certificatePreviews.indexOf(certificate))}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Mobile Framer Motion 3-Item Carousel (1 Center 100%, 2 Sides 30% Opacity) */}
        <section
          aria-label="Certificate folders carousel"
          className="block lg:hidden select-none overflow-hidden w-full"
        >
          <div className="relative flex flex-col items-center gap-1 w-full max-w-full">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="relative flex w-full max-w-full items-center justify-center overflow-hidden py-1 touch-pan-y"
            >
              <div className="flex w-full max-w-full items-center justify-between gap-1 sm:gap-3 px-1">
                {/* Left Folder (30% Opacity Inactive) */}
                {activeIndex > 0 ? (
                  <motion.div
                    key={`left-${activeIndex - 1}`}
                    onClick={() => setActiveIndex(activeIndex - 1)}
                    animate={{ opacity: 0.3, scale: 0.85 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    whileTap={{ scale: 0.82 }}
                    className="w-[24%] max-w-[105px] shrink-0 cursor-pointer text-left opacity-30"
                  >
                    <CertificateFolderContent
                      certificate={certificatePreviews[activeIndex - 1]}
                      isOpen={false}
                    />
                  </motion.div>
                ) : (
                  <div className="w-[24%] max-w-[105px] shrink-0 opacity-0 pointer-events-none" />
                )}

                {/* Center Active Folder (100% Opacity Active) */}
                <motion.div
                  key={`center-${activeIndex}`}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className="w-[48%] max-w-[190px] shrink-0 text-left"
                >
                  <CertificateFolderContent
                    certificate={certificatePreviews[activeIndex]}
                    isOpen={true}
                  />
                </motion.div>

                {/* Right Folder (30% Opacity Inactive) */}
                {activeIndex < certificatePreviews.length - 1 ? (
                  <motion.div
                    key={`right-${activeIndex + 1}`}
                    onClick={() => setActiveIndex(activeIndex + 1)}
                    animate={{ opacity: 0.3, scale: 0.85 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    whileTap={{ scale: 0.82 }}
                    className="w-[24%] max-w-[105px] shrink-0 cursor-pointer text-left opacity-30"
                  >
                    <CertificateFolderContent
                      certificate={certificatePreviews[activeIndex + 1]}
                      isOpen={false}
                    />
                  </motion.div>
                ) : (
                  <div className="w-[24%] max-w-[105px] shrink-0 opacity-0 pointer-events-none" />
                )}
              </div>
            </motion.div>
          </div>
        </section>

        <CertificateViewer
          certificate={selectedCertificate}
          onOpenFullscreen={() => setFullscreenCert(selectedCertificate)}
        />
      </div>

      {/* Fullscreen Certificate Modal */}
      {fullscreenCert && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-150"
          onClick={() => setFullscreenCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenCert.title}
        >
          <button
            type="button"
            onClick={() => setFullscreenCert(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 w-10 h-10 rounded-full bg-zinc-900/80 hover:bg-white text-zinc-400 hover:text-black border border-white/10 hover:border-white shadow-2xl active:scale-95 transition-all duration-150 flex items-center justify-center group"
            aria-label="Close viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="flex flex-col items-center max-w-5xl w-full h-full max-h-[85vh] gap-4 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 min-h-0 flex items-center justify-center w-full">
              <img
                src={fullscreenCert.image}
                alt={`${fullscreenCert.title}, ${fullscreenCert.detail}`}
                loading="eager"
                decoding="async"
                className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>
            <div className="text-center space-y-1 px-4">
              <h2 className="text-white font-sans font-bold text-base sm:text-xl">
                {fullscreenCert.title} · {fullscreenCert.detail}
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-mono">
                Issued by {fullscreenCert.issuer} · {fullscreenCert.issued}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CertificateFolder({
  certificate,
  isOpen,
  onActivate,
}: {
  certificate: CertificatePreview;
  isOpen: boolean;
  onActivate: () => void;
}) {
  return (
    <motion.button
      type="button"
      aria-pressed={isOpen}
      aria-label={`Preview ${certificate.title}, ${certificate.detail}, from ${certificate.issuer}`}
      onClick={onActivate}
      whileTap={{ scale: 0.97 }}
      className="group flex min-w-0 flex-col text-left outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-xl"
    >
      <CertificateFolderContent certificate={certificate} isOpen={isOpen} />
    </motion.button>
  );
}

function CertificateFolderContent({
  certificate,
  isOpen,
}: {
  certificate: CertificatePreview;
  isOpen: boolean;
}) {
  return (
    <>
      <span className="relative block aspect-[1.3/1] [perspective:900px]">
        <span className="absolute inset-x-1 bottom-0 top-4 rounded-xl border border-white/10 bg-[#202020] shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
          <span className="absolute -top-4 left-0 h-6 w-[42%] rounded-t-xl border-x border-t border-white/10 bg-[#262626]" />
        </span>

        {/* Certificate Paper Peek (Snappy Spring Animation) */}
        <motion.span
          initial={false}
          animate={{
            y: isOpen ? "-22%" : "13%",
            rotate: 0,
            opacity: isOpen ? 1 : 0.75,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="absolute bottom-[8%] left-[10%] right-[10%] top-[10%] rounded-sm bg-[#e8e5de] p-1.5 text-[#242424] shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
        >
          <span className="flex h-full flex-col overflow-hidden border border-black/15">
            <img
              src={certificate.image}
              alt={`${certificate.title}, ${certificate.detail}`}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </span>
        </motion.span>

        {/* Top Folder Cover Flap (Snappy 3D Spring Animation) */}
        <motion.span
          initial={false}
          animate={{
            rotateX: isOpen ? -38 : 0,
            y: isOpen ? 10 : 0,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className={`absolute inset-x-1 bottom-0 top-5 flex origin-bottom flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${certificate.accent} bg-[#262626] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_24px_rgba(0,0,0,0.32)]`}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </motion.span>
      </span>

      <span className="mt-3 block text-[13px] leading-snug font-semibold text-zinc-100">
        {certificate.title}
      </span>
      <span className="mt-1 block text-xs leading-snug text-zinc-300">{certificate.detail}</span>
      <span className="mt-1 block text-xs leading-snug text-zinc-400">
        {certificate.issuer} · {certificate.issued}
      </span>
    </>
  );
}

function CertificateViewer({
  certificate,
  onOpenFullscreen,
}: {
  certificate: CertificatePreview;
  onOpenFullscreen: () => void;
}) {
  return (
    <aside
      className="flex flex-col items-center justify-start lg:sticky lg:top-28 lg:self-start w-full mt-14 sm:mt-20 lg:mt-14 pt-0"
      aria-label="Selected certificate preview"
    >
      {/* 3D Scene Container */}
      <div
        className={`relative mx-auto px-1 sm:px-0 [perspective:2000px] group cursor-pointer ${
          certificate.tall
            ? "aspect-[0.72/1] w-[76%] max-w-[380px]"
            : "aspect-[1.4/1] w-full max-w-[580px]"
        }`}
      >
        <div className="relative h-full w-full [transform-style:preserve-3d] transition-transform duration-500 ease-out">
          {/* Folder Base (Back tray that holds the certificate) */}
          <div className="absolute inset-0 rounded-[18px] border border-[#2a2a2c] bg-[#262626] p-[2.5%] shadow-[0_24px_48px_rgba(0,0,0,0.4),inset_0_10px_20px_rgba(0,0,0,0.5)] z-10 flex flex-col">
            <div className="relative h-full w-full rounded-[10px] bg-[#141414] p-[1.5%] shadow-[inset_0_5px_15px_rgba(0,0,0,0.8)] flex flex-col">
              {/* Real Certificate Paper with Fast Pixelated Retro Intro Effect */}
              <div
                onClick={onOpenFullscreen}
                className="relative flex-1 w-full overflow-hidden rounded-[6px] bg-[#fcfcfc] p-2 sm:p-3 shadow-[0_4px_10px_rgba(0,0,0,0.3),inset_0_0_40px_rgba(0,0,0,0.03)] cursor-pointer flex items-center justify-center"
              >
                {/* The reveal is for switching certificates, not for opening the page */}
                <AnimatePresence initial={false}>
                  <motion.div
                    key={certificate.id}
                    initial={{ opacity: 0.2, filter: "blur(8px) contrast(220%)", scale: 1.03 }}
                    animate={{ opacity: 1, filter: "blur(0px) contrast(100%)", scale: 1 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="relative h-full w-full overflow-hidden rounded bg-white flex items-center justify-center"
                  >
                    <img
                      src={certificate.image}
                      alt={`${certificate.title}, ${certificate.detail}`}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-contain"
                    />
                    {/* Subtle pixel grid flash overlay on reveal */}
                    <motion.div
                      initial={{ opacity: 0.35 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:4px_4px]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Folder Cover (The part that hinges open upwards - responsive rotateX) */}
          <div
            className={`absolute inset-x-0 top-0 ${certificate.tall ? "h-[62%]" : "h-[85%]"} origin-top rounded-[18px] [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] z-20 [transform:rotateX(98deg)] sm:[transform:rotateX(108deg)] lg:[transform:rotateX(118deg)] shadow-[0_-20px_40px_rgba(0,0,0,0.5)]`}
          >
            {/* Front Face (Outer Cover) */}
            <div className="absolute inset-0 rounded-[18px] border border-[#333] bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.05)] [backface-visibility:hidden] flex items-center justify-center">
              <div className="text-zinc-500 font-semibold tracking-wider text-xl uppercase font-mono">
                Certification
              </div>
            </div>

            {/* Back Face (Inner Lining of Cover) */}
            <div className="absolute inset-0 rounded-[18px] border border-[#333] bg-[#222] [transform:rotateX(180deg)] [backface-visibility:hidden] shadow-[inset_0_0_40px_rgba(0,0,0,0.4)]" />
          </div>
        </div>
      </div>
    </aside>
  );
}
