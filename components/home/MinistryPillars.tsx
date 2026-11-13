import MinistryPillar from "./MinistryPillar";

// Bible / Book icon
function BibleIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="icon-gold-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5D58D" />
          <stop offset="100%" stopColor="#C58A32" />
        </linearGradient>
      </defs>
      {/* Book cover */}
      <rect x="7" y="6" width="16" height="22" rx="1.5" stroke="url(#icon-gold-1)" strokeWidth="1.5" fill="none" />
      {/* Spine */}
      <line x1="11" y1="6" x2="11" y2="28" stroke="url(#icon-gold-1)" strokeWidth="1.5" />
      {/* Cross on cover */}
      <line x1="17" y1="12" x2="17" y2="22" stroke="url(#icon-gold-1)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="17" x2="21" y2="17" stroke="url(#icon-gold-1)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Pages edge */}
      <path d="M23 8 C26 8, 28 9, 28 10 L28 26 C28 27, 26 28, 23 28" stroke="url(#icon-gold-1)" strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  );
}

// Heart with hands icon
function RestoreIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="icon-gold-2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5D58D" />
          <stop offset="100%" stopColor="#C58A32" />
        </linearGradient>
      </defs>
      {/* Heart */}
      <path
        d="M18 26 C18 26, 7 19, 7 13 C7 10, 9.5 8, 12.5 8 C14.5 8, 16.5 9, 18 11 C19.5 9, 21.5 8, 23.5 8 C26.5 8, 29 10, 29 13 C29 19, 18 26, 18 26Z"
        stroke="url(#icon-gold-2)"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
      {/* Supporting hands */}
      <path d="M11 28 C11 26, 13 25, 15 25 L21 25 C23 25, 25 26, 25 28" stroke="url(#icon-gold-2)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M13 28 L13 30" stroke="url(#icon-gold-2)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M23 28 L23 30" stroke="url(#icon-gold-2)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Arrow / growth icon
function ActivateIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="icon-gold-3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5D58D" />
          <stop offset="100%" stopColor="#C58A32" />
        </linearGradient>
      </defs>
      {/* Ascending arrow */}
      <path
        d="M18 28 L18 10"
        stroke="url(#icon-gold-3)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M11 17 L18 10 L25 17"
        stroke="url(#icon-gold-3)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Growth branches */}
      <path d="M18 16 C18 16, 22 14, 25 11" stroke="url(#icon-gold-3)" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <path d="M18 20 C18 20, 14 18, 11 15" stroke="url(#icon-gold-3)" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      {/* Base */}
      <path d="M13 28 L23 28" stroke="url(#icon-gold-3)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function MinistryPillars() {
  const pillars = [
    {
      icon: <BibleIcon />,
      title: "EQUIP",
      description: "Builds biblical discernment and spiritual strength.",
      delay: 0.7,
    },
    {
      icon: <RestoreIcon />,
      title: "RESTORE",
      description: "Brings healing, wholeness, and integrity.",
      delay: 0.85,
    },
    {
      icon: <ActivateIcon />,
      title: "ACTIVATE",
      description: "Empowers you to walk fully in your purpose.",
      delay: 1.0,
    },
  ];

  return (
    <div
      className="flex flex-row items-start justify-center gap-8 sm:gap-12 lg:gap-16 mt-8 lg:mt-10"
      role="list"
      aria-label="Ministry pillars"
    >
      {pillars.map((pillar) => (
        <div key={pillar.title} role="listitem">
          <MinistryPillar
            icon={pillar.icon}
            title={pillar.title}
            description={pillar.description}
            delay={pillar.delay}
          />
        </div>
      ))}
    </div>
  );
}
