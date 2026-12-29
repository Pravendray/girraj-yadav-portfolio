// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';

// --- INLINE SVG ICONS (ZERO EXTERNAL DEPENDENCIES) ---
const IconArrowLeft = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const IconArrowUpRight = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const IconPlay = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

const IconX = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconLock = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const IconMusic = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

const IconUpload = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const IconDownload = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const IconEdit = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

const IconPlus = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconTrash = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
  </svg>
);

const IconMenu = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="3" y1="7" x2="21" y2="7" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="17" x2="21" y2="17" />
  </svg>
);

const IconAward = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const IconChevronDown = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);


// --- SAFE LOCALSTORAGE HELPERS ---
const STORAGE_KEY = "girraj_yadav_portfolio_v3_awards";

function safeGetStorage(key) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (error) {
    // Ignore storage access errors
  }
  return null;
}

function safeSetStorage(key, value) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch (error) {
    // Ignore storage quota or sandbox errors
  }
}


// --- VIDEO EMBED PARSER (YOUTUBE, VIMEO, GOOGLE DRIVE, MP4) ---
function parseVideoEmbed(url, { muted = false, autoplay = true, controls = true } = {}) {
  if (!url || typeof url !== "string") return { type: "none", src: "" };
  const trimmed = url.trim();

  // YouTube
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    return {
      type: "iframe",
      platform: "youtube",
      src: `https://www.youtube.com/embed/${id}?autoplay=${autoplay ? 1 : 0}&mute=${muted ? 1 : 0}&controls=${controls ? 1 : 0}&rel=0&modestbranding=1&playsinline=1`
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: "iframe",
      platform: "vimeo",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=${autoplay ? 1 : 0}&title=0&byline=0&portrait=0${muted ? "&muted=1&background=1" : ""}`
    };
  }

  // Google Drive
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    return {
      type: "iframe",
      platform: "drive",
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`
    };
  }

  // Direct MP4 / WebM
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: "video", platform: "mp4", src: trimmed };
  }

  return { type: "external", platform: "link", src: trimmed };
}

// --- COMPLETE VERIFIED DATA FOR GIRRAJ YADAV (ayushdeewan) ---
const INITIAL_DATA = {
  profile: {
    name: "GIRRAJ YADAV",
    handle: "ayushdeewan",
    heroPortrait: "IMG_2735_2.jpg",
    fallbackPortrait: "1.jpg",
    showreelUrl: "https://youtu.be/PGnu5GWId3U?si=svNjHbb4vCvG_N-K",
    linkedinUrl: "http://linkedin.com/in/girrajyadav30",
    emailPersonal: "ayushgirraj@gmail.com",
    emailWork: "directedby.gy.ftii@gmail.com",
    mobile: "9993778581",
    city: "Indore, MP",
    baseNote: "Currently based in Pune, Maharashtra",
    youtubePlaylistUrl: "https://www.youtube.com/playlist?list=PLCSRU2UMZ_JI",
    youtubeChannelUrl: "https://www.youtube.com/@ayushdeewan",
    aboutText:
      "I am a Writer & Director trained at the Film and Television Institute of India (FTII), Pune in Direction and TV Production. Before joining FTII, I worked as an independent filmmaker and freelance video editor. Currently pursuing MA in Journalism and Electronic Media from IGNOU, after completing my Bachelors in Business Economics (Honours) from Aryabhatta College, University of Delhi, with a Minor in Psychology.",
    tools: ["DaVinci Resolve", "Final Draft", "WriterDuet", "Avid", "Celtx"]
  },
  roleWork: {
    Writer: [
      {
        title: "Resonance (15 Min Fiction)",
        meta: "Screenplay · Winner, Jagat Murari Memorial Award (NFDC Lensight)",
        url: "https://youtu.be/PGnu5GWId3U?si=svNjHbb4vCvG_N-K"
      },
      {
        title: "The Archived Episode (5 Min Fiction)",
        meta: "Writer & Director · FTII Pune",
        url: "https://youtu.be/2gs-_TbI7hc?si=sPk_K6vxXMUjQsjq"
      },
      {
        title: "Another Shift (Documentary)",
        meta: "Research & Treatment · Pune Cremation Grounds",
        url: "https://youtu.be/V2Af-sIvjik?si=r6TXMMuUbr1FDoqv"
      }
    ],
    Director: [
      {
        title: "Resonance",
        meta: "Writer & Director · 15 Min Fiction",
        url: "https://youtu.be/PGnu5GWId3U?si=svNjHbb4vCvG_N-K"
      },
      {
        title: "Another Shift",
        meta: "Researcher & Director · Documentary",
        url: "https://youtu.be/V2Af-sIvjik?si=r6TXMMuUbr1FDoqv"
      },
      {
        title: "The Archived Episode",
        meta: "Writer & Director · 5 Min Fiction",
        url: "https://youtu.be/2gs-_TbI7hc?si=sPk_K6vxXMUjQsjq"
      },
      {
        title: "Lost In Translation",
        meta: "Researcher & Director · Documentary",
        url: "https://youtu.be/XQPsCGmgdcQ?si=P3frEDQL7XyT2hh2"
      },
      {
        title: "Phase",
        meta: "Director · Short Film / Music Video",
        url: "https://youtu.be/Z75NNaKDO8I?si=VFW0NIXVipBd4f9E"
      }
    ],
    Producer: [
      {
        title: "FTII Replugged — Episode 1",
        meta: "Creative Producer · Multicamera Studio Production ft. Alphons Joseph",
        url: "https://www.youtube.com/@ayushdeewan"
      },
      {
        title: "BAAIMANUS (Short Film)",
        meta: "Executive Director's Assistant · Produced by Aesthete Productions",
        url: "https://www.youtube.com/playlist?list=PLCSRU2UMZ_JI"
      }
    ]
  },
  films: [
    {
      id: "resonance",
      title: "RESONANCE",
      format: "15 Min Fiction · Writer & Director",
      year: "FTII Pune",
      posterUrl: "",
      bgColor: "#92ADA4",
      textColor: "#1C2622",
      awardColor: "#5E6110",
      mutedColor: "#2E3F39",
      synopsis:
        "Diagnosed with terminal colon cancer, an elderly physicist decides to quietly phase himself out of the life of his only grandson before the illness takes away his autonomy and dignity, while his grandson refuses to see caring for him as a sacrifice.",
      award:
        "Winner — Jagat Murari Memorial Award · Best Short Fiction Film at Lensight by NFDC in Mumbai",
      credits:
        "Written & Directed by Girraj Yadav · Cinematography: Rohit Kumar · Editing: Mimansha Singh · Sound Design: Hrithik Sunil · Poster: Ronak",
      trailerUrl: "https://youtu.be/PGnu5GWId3U?si=svNjHbb4vCvG_N-K",
      secretLinkUrl: "https://drive.google.com/file/d/1fWWaXKhzwASYoz_ieerUwWIMHb0bTtdN/view?usp=share_link",
      secretLinkLabel: "Watch Full Film (Secret Screening Link)",
      spotifyUrl: "https://open.spotify.com/track/4iOiEXUCSuMZHh0IuARtj3?si=DdlJ2xzzQQ-Kf6b9aggVQw&utm_source=copy-link",
      spotifyLabel: "Listen to Resonance Theme on Spotify"
    },
    {
      id: "another-shift",
      title: "ANOTHER SHIFT",
      format: "Documentary · Researcher & Director",
      year: "FTII Pune",
      posterUrl: "",
      bgColor: "#A39382",
      textColor: "#1E1B18",
      awardColor: "#3B2D1F",
      mutedColor: "#3E362E",
      synopsis:
        "Across two cremation grounds in Pune, three lives connected by fire and ash reveal how death, for those who work around it, becomes part of an ordinary day's labour.",
      award: "",
      credits:
        "Researched & Directed by Girraj Yadav · Cinematography: Rohit Kumar · Editing: Moin Pathan · Sound: Umakant Jagtap",
      trailerUrl: "https://youtu.be/V2Af-sIvjik?si=r6TXMMuUbr1FDoqv",
      secretLinkUrl: "https://drive.google.com/file/d/1gnSBuj3gBgOiuwz0ADQckvSLkRtcQ3JC/view?usp=share_link",
      secretLinkLabel: "Watch Full Film (Secret Screening Link)",
      spotifyUrl: "",
      spotifyLabel: ""
    },
    {
      id: "the-archived-episode",
      title: "THE ARCHIVED EPISODE",
      format: "5 Min Fiction · Writer & Director",
      year: "FTII Pune",
      posterUrl: "",
      bgColor: "#1B1214",
      textColor: "#F3EAEB",
      awardColor: "#E09B5A",
      mutedColor: "#BCA7AB",
      synopsis:
        "An intimate exploration of memory, silence, and fragments left behind inside forgotten recordings.",
      award: "",
      credits: "Written & Directed by Girraj Yadav · FTII Pune",
      trailerUrl: "https://youtu.be/2gs-_TbI7hc?si=sPk_K6vxXMUjQsjq",
      secretLinkUrl: "https://drive.google.com/file/d/1e4LTRbCEnUghd9SfgZZuSfo8be4XXhAl/view?usp=share_link",
      secretLinkLabel: "Watch Full Film (Secret Screening Link)",
      spotifyUrl: "",
      spotifyLabel: ""
    },
    {
      id: "lost-in-translation",
      title: "LOST IN TRANSLATION",
      format: "Documentary · Researcher & Director",
      year: "FTII Pune",
      posterUrl: "",
      bgColor: "#181A1F",
      textColor: "#EEF2EF",
      awardColor: "#E26D5A",
      mutedColor: "#A9B2BC",
      synopsis:
        "A candid multi-voice documentary conversation unpacking language, nuance, cultural subtext, and how meaning transforms between speakers.",
      award: "",
      credits: "Researched & Directed by Girraj Yadav · FTII Pune",
      trailerUrl: "https://youtu.be/XQPsCGmgdcQ?si=P3frEDQL7XyT2hh2",
      secretLinkUrl: "",
      secretLinkLabel: "",
      spotifyUrl: "",
      spotifyLabel: ""
    },
    {
      id: "ftii-replugged",
      title: "FTII REPLUGGED — EP 1",
      format: "Multicamera Studio Production · Creative Producer",
      year: "ft. Alphons Joseph",
      posterUrl: "",
      bgColor: "#101A24",
      textColor: "#EBF1F6",
      awardColor: "#7FB3E6",
      mutedColor: "#A5B8C9",
      synopsis:
        "A live multicamera studio musical production featuring composer and vocalist Alphons Joseph. Produced from pre-production planning, scheduling, and cue sheets through live floor execution.",
      award: "Creative Producer — Girraj Yadav",
      credits:
        "Creative Producer: Girraj Yadav · Featuring: Composer Alphons Joseph · Multicamera Studio Production, FTII Pune",
      trailerUrl: "",
      secretLinkUrl: "",
      secretLinkLabel: "",
      spotifyUrl: "",
      spotifyLabel: ""
    },
      {
        id: "phase",
        title: "PHASE",
        format: "Short Film / Music Video · Director",
        year: "Independent",
        posterUrl: "",
        bgColor: "#15181C",
        textColor: "#F2F4F7",
        awardColor: "#E26D5A",
        mutedColor: "#A9B2BC",
        synopsis: "",
        award: "",
        credits: "Directed by Girraj Yadav",
        trailerUrl: "",
        secretLinkUrl: "",
        secretLinkLabel: "",
        spotifyUrl: "",
        spotifyLabel: ""
      }
    ],
    awards: [
    {
      id: "award-resonance-nfdc",
      title: "Jagat Murari Memorial Award",
      category: "Winner — Best Short Fiction Film",
      festival: "Lensight by NFDC",
      location: "Mumbai",
      year: "2025 / 2026",
      filmTitle: "Resonance",
      filmId: "resonance",
      note: "Awarded for Writing & Direction of the 15-minute FTII short fiction film Resonance."
    }
  ],
  experience: [
    {
      role: "Executive Director's Assistant",
      project: "BAAIMANUS — Short Film",
      period: "Jan 2026 – Feb 2026",
      duration: "2 Months",
      discipline: "Direction",
      org: "Produced by Aesthete Productions",
      isLatest: true,
      bullets: [
        "Assisted Executive Director across pre-production planning and on-set execution.",
        "Coordinated between departments during pre-production and production.",
        "Supported flow, supervised script, floor management, and on-set execution plan."
      ]
    },
    {
      role: "Producer",
      project: "Multicamera Studio Production — \"FTII: Replugged\"",
      period: "2025 – 2026",
      duration: "Studio Live",
      discipline: "Production",
      org: "FTII Pune · ft. Composer Alphons Joseph",
      isLatest: false,
      bullets: [
        "Produced multicamera studio productions from pre-production planning to live floor execution.",
        "Managed scheduling, cue sheets, camera coordination, and floor management.",
        "Coordinated creative and technical teams during real-time productions under tight timelines.",
        "Collaborated on a live performance production featuring composer Alphons Joseph."
      ]
    },
    {
      role: "Video Editor",
      project: "Documentary Scheme Films",
      period: "Jan 2025 – Feb 2025",
      duration: "2 Months",
      discipline: "Editing",
      org: "Zila Panchayat, Ashoknagar (MP)",
      isLatest: false,
      bullets: [
        "Edited documentary-style videos highlighting rural government scheme implementation and outcomes."
      ]
    },
    {
      role: "Video Editor",
      project: "Digital & Social Productions",
      period: "Nov 2024 – Jan 2025",
      duration: "3 Months",
      discipline: "Editing",
      org: "Gupshup With Ravindra (YouTube)",
      isLatest: false,
      bullets: [
        "Led editing and creative execution for digital and social media video content across multiple productions.",
        "Assisted in production planning, shoot coordination, and post-production workflows."
      ]
    }
  ],
  education: [
    {
      degree: "Post Graduate Diploma in Direction and TV Production",
      period: "Feb 2025 – May 2026",
      school: "Film and Television Institute of India (FTII), Pune",
      note: "Direction, multicamera studio execution, documentary & short-format narrative filmmaking."
    },
    {
      degree: "Bachelor of Arts (Honours) Business Economics",
      period: "Aug 2021 – Aug 2024",
      school: "Aryabhatta College, University of Delhi",
      note: "Completed with a Minor degree in Psychology."
    },
    {
      degree: "MA in Journalism and Electronic Media",
      period: "Currently Pursuing",
      school: "IGNOU",
      note: "Broadcast journalism, electronic media workflows, and mass communication."
    }
  ]
};

// Convert common Google Drive sharing links into image-display URLs.
function getPosterImageUrl(url) {
  if (!url || typeof url !== "string") return "";
  const trimmed = url.trim();
  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  const openMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  const id = fileMatch?.[1] || (trimmed.includes("drive.google.com") ? openMatch?.[1] : "");
  return id ? `https://drive.google.com/uc?export=view&id=${id}` : trimmed;
}

// --- BESPOKE TYPOGRAPHIC POSTER ARTWORK ---
function PosterArtwork({ film, className = "" }) {
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setImgErr(false);
  }, [film.posterUrl]);

  if (film.posterUrl && !imgErr) {
    return (
      <img
        src={getPosterImageUrl(film.posterUrl)}
        alt={film.title}
        onError={() => setImgErr(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (film.id === "resonance") {
    return (
      <div
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between p-6 text-[#1C2622] ${className}`}
        style={{ background: "linear-gradient(180deg, #A9C0B8 0%, #89A69D 65%, #DCE5E1 100%)" }}
      >
        <div className="text-[10px] tracking-[0.24em] uppercase text-center opacity-70">FTII Presents</div>
        <div className="text-center space-y-3 my-auto">
          <div className="font-serif-editorial text-3xl sm:text-4xl tracking-[0.14em] leading-none">
            RES<span className="opacity-45">O</span>NANCE
          </div>
          <svg viewBox="0 0 120 70" className="w-28 mx-auto opacity-55" fill="none" stroke="currentColor" strokeWidth="0.9">
            <line x1="60" y1="0" x2="60" y2="54" />
            <line x1="60" y1="0" x2="26" y2="50" strokeDasharray="3 3" />
            <line x1="60" y1="0" x2="94" y2="50" strokeDasharray="3 3" />
            <circle cx="60" cy="54" r="10" />
            <path d="M18 42 Q60 66 102 42" strokeDasharray="2 3" />
          </svg>
          <div className="text-[10px] italic opacity-75">d²x/dt² + ω²x = 0</div>
        </div>
        <div className="text-center space-y-0.5">
          <div className="text-[9px] uppercase tracking-[0.2em] opacity-65">Written & Directed by</div>
          <div className="text-xs tracking-[0.2em] font-medium">GIRRAJ YADAV</div>
        </div>
      </div>
    );
  }

  if (film.id === "another-shift") {
    return (
      <div
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between p-6 text-[#1E1B18] ${className}`}
        style={{ background: "linear-gradient(180deg, #BFAEA0 0%, #8F7F70 55%, #2D2622 100%)" }}
      >
        <div className="text-[10px] tracking-[0.24em] uppercase text-center opacity-70">FTII Presents</div>
        <div className="text-center space-y-2 my-auto">
          <div className="font-serif-editorial text-2xl sm:text-3xl tracking-[0.28em] leading-snug">
            ANOTHER
            <br />
            SHIFT
          </div>
          <div className="w-12 h-[1px] bg-current mx-auto opacity-45" />
          <div className="text-[9px] tracking-[0.28em] uppercase opacity-70">Just Like Yours</div>
        </div>
        <div className="text-center space-y-0.5 text-[#E8DFD5]">
          <div className="text-[9px] uppercase tracking-[0.2em] opacity-70">Researched & Directed by</div>
          <div className="text-xs tracking-[0.2em] font-medium">GIRRAJ YADAV</div>
        </div>
      </div>
    );
  }

  if (film.id === "the-archived-episode") {
    return (
      <div
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between p-6 text-center text-[#F3EAEB] ${className}`}
        style={{ background: "radial-gradient(circle at 60% 35%, #5C242F 0%, #1B1214 70%, #0E0709 100%)" }}
      >
        <div className="text-[10px] tracking-[0.24em] uppercase opacity-60">5 Min Fiction</div>
        <div className="my-auto">
          <div className="text-[10px] tracking-[0.32em] uppercase text-[#E09B5A] mb-2">THE</div>
          <div className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight text-[#E09B5A] leading-none">
            ARCHIVED
          </div>
          <div className="text-xs tracking-[0.34em] uppercase opacity-85 mt-2">EPISODE</div>
        </div>
        <div className="text-[10px] tracking-[0.2em] uppercase opacity-65">GIRRAJ YADAV</div>
      </div>
    );
  }

  if (film.id === "lost-in-translation") {
    return (
      <div
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between p-6 text-center text-[#EEF2EF] ${className}`}
        style={{ background: "linear-gradient(135deg, #272B33 0%, #13151A 100%)" }}
      >
        <div className="text-[10px] tracking-[0.24em] uppercase opacity-60">Documentary</div>
        <div className="my-auto">
          <div className="text-xs tracking-[0.28em] uppercase opacity-75">LOST IN</div>
          <div className="inline-block font-sans font-extrabold text-2xl sm:text-3xl tracking-wide bg-[#E26D5A] text-white px-3 py-1 mt-1.5">
            TRANSLATION
          </div>
        </div>
        <div className="text-[10px] tracking-[0.2em] uppercase opacity-65">GIRRAJ YADAV</div>
      </div>
    );
  }

  if (film.id === "ftii-replugged") {
    return (
      <div
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between p-6 text-[#EBF1F6] ${className}`}
        style={{ background: "linear-gradient(160deg, #0D1B2A 0%, #1A334D 55%, #091018 100%)" }}
      >
        <div className="text-[10px] tracking-[0.22em] uppercase text-center opacity-70">Creative Producer</div>
        <div className="text-center space-y-2 my-auto">
          <div className="text-[9px] tracking-[0.24em] uppercase text-[#8FC1E3]">Multicam Studio · EP 1</div>
          <div className="font-sans font-bold text-2xl sm:text-3xl tracking-tight leading-none">
            FTII
            <br />
            REPLUGGED
          </div>
          <div className="text-[10px] tracking-[0.14em] uppercase opacity-80 pt-1">
            ft. Alphons Joseph
          </div>
        </div>
        <div className="text-center text-[10px] tracking-[0.18em] uppercase opacity-65">GIRRAJ YADAV</div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full relative overflow-hidden flex flex-col justify-between p-6 text-center text-[#F2F4F7] ${className}`}
      style={{ background: "radial-gradient(circle at 30% 25%, #2C3540 0%, #15181C 65%, #0C0E11 100%)" }}
    >
      <div className="text-[10px] tracking-[0.24em] uppercase opacity-55">Short Film / Music Video</div>
      <div className="my-auto">
        <div className="font-serif-editorial text-4xl sm:text-5xl tracking-[0.24em] leading-none">
          {film.title}
        </div>
        <div className="w-10 h-[1px] bg-white/35 mx-auto mt-4" />
      </div>
      <div className="text-[10px] tracking-[0.2em] uppercase opacity-60">Directed by Girraj Yadav</div>
    </div>
  );
}

// --- SMOOTH SCROLL REVEAL ---
function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 800ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 800ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`
      }}
      className={className}
    >
      {children}
    </div>
  );
}

// --- MAIN APPLICATION ---
export default function App() {
  const [data, setData] = useState(() => {
    const saved = safeGetStorage(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile && Array.isArray(parsed.films)) return parsed;
      } catch {
        // Fallback safely
      }
    }
    return INITIAL_DATA;
  });

  const [heroSrc, setHeroSrc] = useState(data.profile.heroPortrait || "IMG_2735_2.jpg");
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(() => {
    const path = typeof window !== "undefined" ? window.location.pathname.replace(/\/$/, "") : "";
    const requested = path.split("/").filter(Boolean)[0] || "home";
    return ["home", "about", "filmography", "awards", "experience", "education", "contact"].includes(requested) ? requested : "home";
  });
  const [activeRole, setActiveRole] = useState(null);
  const [activeFilm, setActiveFilm] = useState(null);
  const [lightbox, setLightbox] = useState(null); // { title, subtitle, url, film }
  const [cmsOpen, setCmsOpen] = useState(false);
  const isAdminRoute = typeof window !== "undefined" && window.location.pathname.replace(/\/$/, "") === "/admin";
  const [adminUser, setAdminUser] = useState(null);
  const [adminLoginError, setAdminLoginError] = useState("");
  const [adminLoginLoading, setAdminLoginLoading] = useState(false);
  const [expandedExp, setExpandedExp] = useState(0);
  const [expFilter, setExpFilter] = useState("All");
  const [toast, setToast] = useState(null);
  const [autoShowreel, setAutoShowreel] = useState(false);
  const heroFileRef = useRef(null);
  const jsonFileRef = useRef(null);

  useEffect(() => {
    safeSetStorage(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/\/$/, "");
      const requested = path.split("/").filter(Boolean)[0] || "home";
      setCurrentPage(["home", "about", "filmography", "awards", "experience", "education", "contact"].includes(requested) ? requested : "home");
      setMobileNavOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (event, page) => {
    if (event) event.preventDefault();
    const safePage = ["home", "about", "filmography", "awards", "experience", "education", "contact"].includes(page) ? page : "home";
    const nextPath = safePage === "home" ? "/" : `/${safePage}`;
    if (window.location.pathname !== nextPath) window.history.pushState({}, "", nextPath);
    setCurrentPage(safePage);
    setMobileNavOpen(false);
    setActiveFilm(null);
    setLightbox(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    setHeroSrc(data.profile.heroPortrait || "IMG_2735_2.jpg");
    setHeroImgFailed(false);
  }, [data.profile.heroPortrait]);

  useEffect(() => {
    document.body.style.overflow = activeFilm || activeRole || lightbox || cmsOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeFilm, activeRole, lightbox, cmsOpen]);

  useEffect(() => {
    if (!isAdminRoute || adminUser) return;
    let cancelled = false;
    const loadGoogleIdentity = () => {
      if (cancelled || !window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: async (response) => {
          setAdminLoginLoading(true);
          setAdminLoginError("");
          try {
            const result = await fetch("/api/auth/google", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ credential: response.credential })
            });
            const payload = await result.json();
            if (!result.ok || !payload.email) throw new Error(payload.error || "Google sign-in could not be verified.");
            setAdminUser({ email: payload.email });
            setCmsOpen(true);
          } catch (error) {
            setAdminLoginError(error.message || "Unable to sign in. Please try again.");
          } finally {
            setAdminLoginLoading(false);
          }
        }
      });
      const button = document.getElementById("google-admin-signin");
      if (button) window.google.accounts.id.renderButton(button, { theme: "outline", size: "large", shape: "pill", text: "signin_with", width: 280 });
    };
    if (window.google?.accounts?.id) loadGoogleIdentity();
    else {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = loadGoogleIdentity;
      document.head.appendChild(script);
    }
    return () => { cancelled = true; };
  }, [isAdminRoute, adminUser]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleHeroImgError = () => {
    if (heroSrc !== data.profile.fallbackPortrait && data.profile.fallbackPortrait) {
      setHeroSrc(data.profile.fallbackPortrait);
    } else {
      setHeroImgFailed(true);
    }
  };

  const handleUploadImageFile = (file, onResult) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") onResult(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const openFilmLightbox = (film) => {
    const playableUrl = film.trailerUrl || film.secretLinkUrl;
    if (!playableUrl) {
      setActiveFilm(film);
      showToast("Add a trailer or film URL in Edit / JSON");
      return;
    }
    setLightbox({
      title: film.title,
      subtitle: `${film.year} · ${film.format}`,
      url: playableUrl,
      film
    });
  };

  const handleAddFilm = () => {
    const newFilm = {
      id: `film-${Date.now()}`,
      title: "NEW PROJECT",
      format: "Short Film · Director",
      year: "2026",
      posterUrl: "",
      bgColor: "#15181C",
      textColor: "#F2F4F7",
      awardColor: "#92ADA4",
      mutedColor: "#A0AAB5",
      synopsis: "Add a short synopsis for this project.",
      award: "",
      credits: "Directed by Girraj Yadav",
      trailerUrl: "",
      secretLinkUrl: "",
      secretLinkLabel: "Watch Full Film (Secret Screening Link)",
      spotifyUrl: "",
      spotifyLabel: ""
    };
    setData((prev) => ({ ...prev, films: [...prev.films, newFilm] }));
    showToast("New project added at bottom of CMS");
  };

  const updateFilmField = (index, field, value) => {
    setData((prev) => ({
      ...prev,
      films: prev.films.map((film, i) =>
        i === index ? { ...film, [field]: value } : film
      )
    }));
  };

  const handleDeleteFilm = (id) => {
    if (!window.confirm("Delete this movie from the Filmography?")) return;
    setData((prev) => ({
      ...prev,
      films: prev.films.filter((film) => film.id !== id)
    }));
    if (activeFilm?.id === id) setActiveFilm(null);
    showToast("Movie removed from Filmography");
  };

  const handleAddAward = () => {
    const newAward = {
      id: `award-${Date.now()}`,
      title: "New Award / Official Selection",
      category: "Winner / Finalist",
      festival: "Film Festival Name",
      location: "City",
      year: "2026",
      filmTitle: "Resonance",
      filmId: "resonance",
      note: ""
    };
    setData((prev) => ({ ...prev, awards: [...(prev.awards || []), newAward] }));
    showToast("New award added in CMS");
  };

  const handleDeleteAward = (id) => {
    setData((prev) => ({
      ...prev,
      awards: (prev.awards || []).filter((a) => a.id !== id)
    }));
    showToast("Award removed");
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "girraj-yadav-portfolio.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Portfolio JSON exported");
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed && parsed.profile && Array.isArray(parsed.films)) {
          setData(parsed);
          showToast("Portfolio updated from JSON");
        } else {
          showToast("Invalid JSON structure");
        }
      } catch {
        showToast("Could not parse JSON file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const navItems = [
    { label: "Home", page: "home", href: "/" },
    { label: "About", page: "about", href: "/about" },
    { label: "Filmography", page: "filmography", href: "/filmography" },
    { label: "Awards", page: "awards", href: "/awards" },
    { label: "Experience", page: "experience", href: "/experience" },
    { label: "Education", page: "education", href: "/education" },
    { label: "Contact", page: "contact", href: "/contact" }
  ];

  const getPosterBadge = (film) => {
    if (film.award && film.award.toLowerCase().includes("winner")) return "NFDC WINNER";
    if (film.trailerUrl && film.trailerUrl.includes("youtu")) return "YOUTUBE";
    if (film.secretLinkUrl && film.secretLinkUrl.includes("drive.google")) return "FULL FILM";
    return "PROJECT";
  };

  const films = Array.isArray(data.films) ? data.films : [];
  const awards = Array.isArray(data.awards) ? data.awards : [];
  const experiences = Array.isArray(data.experience) ? data.experience : [];
  const expDisciplines = ["All", "Direction", "Production", "Editing"];
  const filteredExperiences =
    expFilter === "All"
      ? experiences
      : experiences.filter(
          (item) => (item.discipline || "").toLowerCase() === expFilter.toLowerCase()
        );

  const getDisciplineBadgeClass = (discipline) => {
    switch ((discipline || "").toLowerCase()) {
      case "direction":
        return "bg-amber-200/15 text-amber-200 border-amber-200/30";
      case "production":
        return "bg-[#92ADA4]/15 text-[#B4CEC5] border-[#92ADA4]/35";
      case "editing":
        return "bg-sky-200/12 text-sky-200 border-sky-200/25";
      default:
        return "bg-white/10 text-zinc-200 border-white/20";
    }
  };

  if (isAdminRoute && !adminUser) {
    return (
      <main className="min-h-screen bg-[#f7f7f6] text-[#171717] flex items-center justify-center px-6">
        <section className="w-full max-w-md bg-white border border-black/10 rounded-xl p-8 sm:p-10 shadow-sm text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#777] mb-4">Girraj Yadav · Portfolio</p>
          <h1 className="font-serif-editorial text-3xl mb-2">Admin sign in</h1>
          <p className="text-sm text-[#777] mb-8">Sign in with the authorised Google account to manage this portfolio.</p>
          <div id="google-admin-signin" className="flex justify-center min-h-10" />
          {adminLoginLoading && <p className="text-xs text-[#777] mt-4">Verifying your account…</p>}
          {adminLoginError && <p role="alert" className="text-sm text-red-700 mt-4">{adminLoginError}</p>}
          <a href="/" className="inline-block mt-8 text-xs uppercase tracking-[0.16em] text-[#777] hover:text-black">Back to public website</a>
        </section>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#171717] antialiased selection:bg-[#171717] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
        html {
          scroll-behavior: smooth;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-serif-editorial {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-weight: 500;
          letter-spacing: -0.045em;
        }
        /* Clean white editorial theme inspired by the supplied reference. */
        #hero { background: #fff !important; color: #171717 !important; }
        #hero [class*="text-white"] { color: #242424 !important; }
        #hero [class*="text-[#92ADA4]"] { color: #666 !important; }
        #hero [class*="border-white"] { border-color: rgba(0,0,0,.15) !important; }
        #about, #filmography, #awards, #experience, #education, #contact {
          background: #fff !important;
          color: #171717 !important;
          border-color: rgba(0,0,0,.09) !important;
        }
        #about [class*="text-white"], #filmography [class*="text-white"],
        #awards [class*="text-white"], #experience [class*="text-white"],
        #education [class*="text-white"], #contact [class*="text-white"] {
          color: #242424 !important;
        }
        #about [class*="text-[#F5EDE8]"], #about [class*="text-[#F5F2EE]"],
        #filmography [class*="text-[#F5F2EE]"], #awards [class*="text-[#F5F2EE]"],
        #experience [class*="text-[#F5F2EE]"], #education [class*="text-[#F5F2EE]"],
        #contact [class*="text-[#F5F2EE]"] { color: #171717 !important; }
        #about [class*="border-[#F5EDE8]"], #about [class*="border-white"],
        #filmography [class*="border-white"], #awards [class*="border-white"],
        #experience [class*="border-white"], #education [class*="border-white"],
        #contact [class*="border-white"] { border-color: rgba(0,0,0,.12) !important; }
        #experience [class*="bg-white/"], #education [class*="bg-white/"],
        #about [class*="bg-[#F5EDE8]"] { background: #f7f7f7 !important; }
        #awards [class*="bg-gradient-to-br"] { background: #fafafa !important; }
        #experience [class*="bg-[#111111]"] { background: #fff !important; }
        #about [class*="text-[#F5EDE8]"], #about [class*="text-[#F5EDE8]/"] { color: #555 !important; }

        /* Contrast fixes for the light editorial theme. */
        #hero button:first-of-type,
        #hero button:first-of-type span,
        #hero button:first-of-type svg { color: #fff !important; }
        #hero button:first-of-type { background: #171717 !important; border-color: #171717 !important; }
        #hero button:first-of-type:hover { background: #3a3a3a !important; }
        #hero > div:last-child { color: #666 !important; }
        #hero > div:last-child a { color: #555 !important; }

        #about .tools-software-panel {
          background: #f1f1f1 !important;
          border: 1px solid #dedede !important;
          border-radius: 3px;
          padding: 22px 24px !important;
        }
        #about .tools-software-panel span {
          background: #e4e4e4 !important;
          border-color: #d1d1d1 !important;
          color: #333 !important;
        }

        #filmography [class*="text-white/"],
        #experience [class*="text-white/"],
        #awards [class*="text-white/"] { color: #555 !important; }
        #filmography [class*="text-[#92ADA4]"],
        #experience [class*="text-[#92ADA4]"],
        #experience [class*="text-[#B4CEC5]"],
        #awards [class*="text-[#92ADA4]"],
        #awards [class*="text-[#BFD3CC]"],
        #awards [class*="text-[#DCE9E4]"],
        #awards [class*="text-[#DFD78A]"] { color: #555 !important; }
        #awards [class*="bg-gradient-to-br"] {
          background: #f7f7f6 !important;
          background-image: none !important;
          border-color: #d8d8d8 !important;
        }
        #awards button {
          color: #242424 !important;
          background: #ededed !important;
          border: 1px solid #cfcfcf !important;
        }
        #awards button:hover { background: #dedede !important; }

        #experience .experience-card {
          background: #f8f8f8 !important;
          border-color: #dedede !important;
        }
        #experience .experience-card:hover,
        #experience .experience-card.is-expanded {
          background: #f1f1f1 !important;
          border-color: #bfc9c4 !important;
        }
        #experience .experience-card h3 { color: #202020 !important; }
        #experience .experience-card [class*="text-[#B4CEC5]"],
        #experience .experience-card [class*="text-[#B9CEC6]"] { color: #555 !important; }
        #experience .experience-card [class*="border-white"] { border-color: #d7d7d7 !important; }
        #experience .experience-card [class*="bg-white/"] { background: #f3f3f3 !important; }
        #experience .experience-card [class*="text-white/"] { color: #555 !important; }
        #experience .experience-card [class*="bg-[#92ADA4]"] { background: #e7eeeb !important; }
        #experience .experience-card [class*="border-[#92ADA4]"] { border-color: #bdcbc5 !important; }
        @keyframes viewReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-view-in {
          animation: viewReveal 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* --- TOAST --- */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-5 py-2 rounded-full bg-[#1C1C1E]/95 border border-white/15 text-white text-xs tracking-wide shadow-2xl">
          {toast}
        </div>
      )}

      {/* ================================================================= */}
      {/* 1. STICKY NAVIGATION                                              */}
      {/* ================================================================= */}
      <header className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/[0.08] shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
          <a href="/" onClick={(event) => navigateTo(event, "home")} className="text-xs uppercase tracking-[0.26em] text-[#171717] hover:text-[#777] transition-colors shrink-0">
            {data.profile.name}
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => navigateTo(event, item.page)}
                aria-current={currentPage === item.page ? "page" : undefined}
                className={`text-[11px] uppercase tracking-[0.2em] transition-colors ${currentPage === item.page ? "text-[#171717]" : "text-[#777] hover:text-[#171717]"}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {adminUser && (
              <>
                <span className="hidden sm:inline text-[10px] text-[#777]">{adminUser.email}</span>
                <button onClick={() => setCmsOpen(true)} className="px-3.5 py-1.5 rounded-full bg-[#171717] hover:bg-[#333] text-white border border-[#171717] text-[10px] uppercase tracking-[0.18em] inline-flex items-center gap-1.5 transition-all cursor-pointer">
                  <IconEdit className="w-3 h-3" /><span>Edit / JSON</span>
                </button>
                <button onClick={() => { setAdminUser(null); setCmsOpen(false); }} className="text-[10px] uppercase tracking-[0.16em] text-[#777] hover:text-black">Sign out</button>
              </>
            )}
            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden w-9 h-9 rounded-full border border-black/15 flex items-center justify-center text-[#171717] cursor-pointer"
            >
              <IconMenu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="lg:hidden bg-white border-t border-black/10 px-6 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => navigateTo(event, item.page)}
                aria-current={currentPage === item.page ? "page" : undefined}
                className={`text-xs uppercase tracking-[0.2em] py-1 ${currentPage === item.page ? "text-[#171717]" : "text-[#777] hover:text-[#171717]"}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ================================================================= */}
      {/* 2. HERO SECTION (#0E0E0E)                                         */}
      {/* ================================================================= */}
      {currentPage === "home" && (
      <section
        id="hero"
        className="relative min-h-screen w-full bg-white pt-16 flex flex-col justify-between overflow-hidden"
      >
        {/* Background Portrait or 5-second Auto Showreel */}
        <div className="absolute inset-0">
          {autoShowreel && data.profile.showreelUrl ? (
            (() => {
              const embed = parseVideoEmbed(data.profile.showreelUrl, { muted: true, autoplay: true, controls: false });
              return embed.type === "iframe" ? (
                <iframe
                  src={embed.src}
                  title="Showreel Background"
                  className="w-full h-full border-0 scale-110 opacity-45 pointer-events-none"
                  allow="autoplay; fullscreen"
                />
              ) : (
                <img src={heroSrc} alt={data.profile.name} onError={handleHeroImgError} className="w-full h-full object-cover object-top opacity-45" />
              );
            })()
          ) : !heroImgFailed ? (
            <img
              src={heroSrc}
              alt={data.profile.name}
              onError={handleHeroImgError}
              className="w-full h-full object-cover object-top opacity-55"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#f4f4f2] via-white to-[#eeeeec]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/55 to-white/70" />
        </div>

        {/* Center Editorial Title */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-14 my-auto py-20">
          <div className="max-w-3xl space-y-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#92ADA4]">
              {data.profile.handle} · {data.profile.city}
            </div>
            <h1 className="font-serif-editorial text-5xl sm:text-7xl lg:text-8xl tracking-[0.04em] leading-[0.95] text-white">
              {data.profile.name}
            </h1>

            {/* Clickable Roles */}
            <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base text-white/80 font-light tracking-wide pt-1">
              {["Writer", "Director", "Producer"].map((role, i) => (
                <React.Fragment key={role}>
                  <button
                    onClick={() => setActiveRole(role)}
                    className="hover:text-[#92ADA4] border-b border-transparent hover:border-[#92ADA4] pb-0.5 transition-colors cursor-pointer"
                  >
                    {role}
                  </button>
                  {i < 2 && <span className="text-white/30">|</span>}
                </React.Fragment>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={() =>
                  setLightbox({
                    title: `${data.profile.name} — Showreel`,
                    subtitle: "Writer · Director · Producer",
                    url: data.profile.showreelUrl,
                    film: null
                  })
                }
                className="px-6 py-2.5 rounded-full bg-[#171717] text-white hover:bg-[#444] text-[11px] uppercase tracking-[0.2em] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <IconPlay className="w-3.5 h-3.5" />
                <span>Showreel —</span>
              </button>

              <button
                onClick={() => setAutoShowreel((v) => !v)}
                className="px-4 py-2.5 rounded-full bg-white/80 hover:bg-white border border-black/15 text-[11px] uppercase tracking-[0.18em] text-[#222] transition-colors cursor-pointer"
              >
                {autoShowreel ? "Auto-Reel: On" : "Auto-Reel: Off"}
              </button>

              <button
                onClick={() => heroFileRef.current?.click()}
                className="px-4 py-2.5 rounded-full bg-white/80 hover:bg-white border border-black/15 text-[11px] uppercase tracking-[0.18em] text-[#222] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <IconUpload className="w-3 h-3" />
                <span>Photo</span>
              </button>
              <input
                ref={heroFileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  handleUploadImageFile(e.target.files?.[0], (url) => {
                    setData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, heroPortrait: url }
                    }));
                    showToast("Hero portrait updated");
                  });
                  e.target.value = "";
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Contact Bar */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-14 pb-8 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-white/60">
          <div className="flex flex-wrap items-center gap-5">
            <a href={data.profile.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white inline-flex items-center gap-1 transition-colors">
              <span>LinkedIn</span>
              <IconArrowUpRight className="w-3 h-3" />
            </a>
            <a href={`mailto:${data.profile.emailPersonal}`} className="hover:text-white transition-colors">
              {data.profile.emailPersonal}
            </a>
            <a href={`mailto:${data.profile.emailWork}`} className="hover:text-white transition-colors">
              {data.profile.emailWork}
            </a>
            <a href={`tel:+91${data.profile.mobile}`} className="hover:text-white transition-colors">
              +91 {data.profile.mobile}
            </a>
          </div>
          <a href="/filmography" onClick={(event) => navigateTo(event, "filmography")} className="hover:text-[#92ADA4] transition-colors">
            Explore Work ↓
          </a>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 3. ABOUT SECTION (#3C2D27)                                        */}
      {/* ================================================================= */}
      {currentPage === "about" && (
      <section
        id="about"
        className="w-full min-h-[78vh] bg-white text-[#171717] px-6 sm:px-14 py-24 sm:py-32 flex flex-col justify-center"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          <FadeIn className="space-y-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#777]">
              About _
            </div>
            <p className="font-serif-editorial text-2xl sm:text-4xl lg:text-[42px] leading-[1.36] text-[#171717]">
              {data.profile.aboutText}
            </p>
          </FadeIn>

          {/* Tools & Software Strip */}
          <FadeIn delay={120} className="tools-software-panel mt-8">
            <div className="text-[10px] uppercase tracking-[0.26em] text-[#777] mb-4">
              Tools & Software
            </div>
            <div className="flex flex-wrap gap-2.5">
              {(data.profile.tools || []).map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-1.5 rounded-full bg-[#f7f7f7] border border-black/10 text-xs tracking-wide text-[#333]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 4. SELECTED FILMOGRAPHY (#0A0A0A — DILJIT FILM 2:3 POSTER GRID)   */}
      {/* ================================================================= */}
      {currentPage === "filmography" && (
      <section
        id="filmography"
        className="w-full bg-white text-[#171717] px-6 sm:px-14 py-24 sm:py-32"
      >
        <div className="max-w-[1180px] mx-auto space-y-12 sm:space-y-16">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.26em] text-white/40 mb-2">
                Selected Works · Watch With Sound
              </div>
              <h2 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl tracking-[-0.05em] text-[#171717]">
                filmography -
              </h2>
            </div>
            <div className="text-xs text-white/45 tracking-wide">
              Click any poster to play · Click title for full project page
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10 sm:gap-x-7 sm:gap-y-12">
            {films.map((film, idx) => (
              <FadeIn key={film.id} delay={idx * 65} className="flex flex-col w-full max-w-[290px] mx-auto">
                <button
                  onClick={() => openFilmLightbox(film)}
                  aria-label={`Play ${film.title}`}
                  className="relative w-full aspect-[2/3] max-h-[390px] overflow-hidden rounded-sm bg-neutral-100 border border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.10)] group cursor-pointer focus:outline-none text-left"
                >
                  <PosterArtwork
                    film={film}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/45 transition-colors duration-500" />

                  <div className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[9px] uppercase tracking-[0.2em] text-white/90">
                    {getPosterBadge(film)}
                  </div>

                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 pointer-events-none">
                    <span className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-black/45 backdrop-blur-md border border-white/55 text-white flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#0A0A0A] group-hover:border-white">
                      <IconPlay className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/45 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                      Play With Sound
                    </span>
                  </div>
                </button>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <button
                    onClick={() => setActiveFilm(film)}
                    className="text-left group/meta cursor-pointer"
                  >
                    <h3 className="font-serif-editorial text-xl sm:text-2xl text-white/95 group-hover/meta:text-[#92ADA4] transition-colors leading-tight">
                      {film.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-white/50 tracking-wide mt-1">
                      {film.year} · {film.format}
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveFilm(film)}
                    className="mt-1 shrink-0 text-[10px] uppercase tracking-[0.18em] text-white/55 hover:text-white border-b border-white/20 hover:border-white/70 pb-0.5 transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 5. AWARDS & RECOGNITION (#0D1311 — RESONANCE SAGE/GOLD ACCENT)    */}
      {/* ================================================================= */}
      {currentPage === "awards" && (
      <section
        id="awards"
        className="w-full bg-white text-[#171717] px-6 sm:px-14 py-24 sm:py-32 border-t border-[#92ADA4]/20"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#92ADA4]">
                <IconAward className="w-3.5 h-3.5 text-[#C8BE66]" />
                <span>Recognition & Honours</span>
              </div>
              <h2 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl text-[#171717]">
                Awards & Recognition
              </h2>
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#92ADA4]/80">
              {awards.length} {awards.length === 1 ? "Honour" : "Honours"}
            </span>
          </FadeIn>

          <div className="space-y-6">
            {awards.map((award, idx) => {
              const linkedFilm = films.find((f) => f.id === award.filmId);
              return (
                <FadeIn
                  key={award.id || idx}
                  delay={idx * 70}
                  className="p-7 sm:p-10 rounded-sm border border-[#dedede] bg-[#f7f7f6] flex flex-col md:flex-row md:items-center justify-between gap-8"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#C8BE66]/15 border border-[#C8BE66]/40 text-[#DFD78A] text-[10px] uppercase tracking-[0.2em]">
                        {award.category}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#92ADA4]">
                        {award.year}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-white leading-tight">
                      {award.title}
                    </h3>

                    <div className="text-sm text-[#BFD3CC] tracking-wide">
                      {award.festival}
                      {award.location ? ` · ${award.location}` : ""}
                      {award.filmTitle ? ` — ` : ""}
                      {award.filmTitle && (
                        <span className="text-white font-medium">{award.filmTitle}</span>
                      )}
                    </div>

                    {award.note && (
                      <p className="text-xs sm:text-sm text-white/60 leading-relaxed pt-1">
                        {award.note}
                      </p>
                    )}
                  </div>

                  {linkedFilm && (
                    <button
                      onClick={() => setActiveFilm(linkedFilm)}
                      className="shrink-0 self-start md:self-center px-5 py-2.5 rounded-full bg-[#92ADA4]/15 hover:bg-[#92ADA4] text-[#DCE9E4] hover:text-[#0D1311] border border-[#92ADA4]/40 text-[11px] uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>View {linkedFilm.title}</span>
                      <IconArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 6. WORK EXPERIENCE (#111111 — MINIMALIST EDITORIAL LEDGER)        */}
      {/* ================================================================= */}
      {currentPage === "experience" && (
      <section
        id="experience"
        className="w-full bg-white text-[#171717] px-6 sm:px-14 py-24 sm:py-32 border-t border-white/[0.06]"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.26em] text-white/40 mb-2">
                Selected Credits
              </div>
              <h2 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl text-[#171717]/95">
                Work Experience
              </h2>
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">
              Click a row to expand details
            </div>
          </FadeIn>

          <div className="relative space-y-5 md:space-y-7">
            {/* Quiet timeline rail */}
            <div className="absolute left-[7px] top-3 bottom-5 w-px bg-gradient-to-b from-[#92ADA4]/70 via-black/10 to-transparent md:left-[195px]" />

            {experiences.map((exp, idx) => {
              const isOpen = expandedExp === idx;
              const bullets = Array.isArray(exp.bullets)
                ? exp.bullets
                : exp.details
                ? [exp.details]
                : [];
              return (
                <FadeIn key={`${exp.role}-${idx}`} delay={idx * 65}>
                  <div className="relative grid grid-cols-[24px_minmax(0,1fr)] md:grid-cols-[172px_48px_minmax(0,1fr)] gap-x-3 md:gap-x-0 items-start">
                    {/* Date column */}
                    <div className="hidden md:block md:pt-5 md:pr-5 md:text-right">
                      <div className="text-[11px] uppercase tracking-[0.16em] leading-relaxed text-white/55">
                        {exp.period}
                      </div>
                      {exp.duration && (
                        <div className="mt-2 text-[10px] tracking-[0.12em] text-white/30">
                          {exp.duration}
                        </div>
                      )}
                    </div>

                    {/* Timeline marker */}
                    <div className="relative flex justify-center pt-6">
                      <span className={`relative z-10 block h-[15px] w-[15px] rounded-full border-[3px] ${exp.isLatest ? "border-[#92ADA4] bg-[#92ADA4]/25 shadow-[0_0_0_5px_rgba(146,173,164,0.08)]" : "border-white/35 bg-[#111111]"}`} />
                    </div>

                    {/* Experience card */}
                    <div className={`experience-card min-w-0 overflow-hidden rounded-sm border transition-colors duration-300 ${isOpen ? "is-expanded border-[#92ADA4]/35 bg-white/[0.045]" : "border-white/[0.09] bg-white/[0.018] hover:border-white/20 hover:bg-white/[0.035]"}`}>
                      <button
                        onClick={() => setExpandedExp(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 text-left group cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 mb-3 md:hidden">
                          <span className="text-[10px] uppercase tracking-[0.15em] text-white/55">{exp.period}</span>
                          {exp.duration && <span className="text-[10px] text-white/30">· {exp.duration}</span>}
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-serif-editorial text-2xl sm:text-[30px] leading-tight text-white/95 group-hover:text-[#B9CEC6] transition-colors">
                                {exp.role}
                              </h3>
                              {exp.isLatest && (
                                <span className="shrink-0 px-2 py-1 rounded-full border border-[#92ADA4]/30 bg-[#92ADA4]/10 text-[9px] uppercase tracking-[0.15em] text-[#B9CEC6]">
                                  Latest
                                </span>
                              )}
                            </div>
                            {exp.project && (
                              <div className="text-[11px] sm:text-xs uppercase tracking-[0.13em] text-[#B4CEC5] leading-relaxed">
                                {exp.project}
                              </div>
                            )}
                            {exp.org && <div className="text-xs text-white/45">{exp.org}</div>}
                          </div>
                          <span className={`mt-1 shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 group-hover:border-[#92ADA4]/40 group-hover:text-[#B4CEC5] transition-all ${isOpen ? "bg-[#92ADA4]/10 rotate-180" : ""}`}>
                            <IconChevronDown className="w-4 h-4 transition-transform duration-300" />
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {exp.discipline && (
                            <span className={`px-2.5 py-1 rounded-full border text-[9px] uppercase tracking-[0.15em] ${getDisciplineBadgeClass(exp.discipline)}`}>
                              {exp.discipline}
                            </span>
                          )}
                          <span className="text-[10px] uppercase tracking-[0.13em] text-white/30">{isOpen ? "Hide details" : "View details"}</span>
                        </div>
                      </button>

                      {isOpen && bullets.length > 0 && (
                        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-white/[0.08] animate-view-in">
                          <ul className="space-y-3 pt-4 text-sm text-white/65 leading-relaxed">
                            {bullets.map((line, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-3">
                                <span className="mt-[9px] h-1 w-1 rounded-full bg-[#92ADA4] shrink-0" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 6. EDUCATION (#181818)                                            */}
      {/* ================================================================= */}
      {currentPage === "education" && (
      <section
        id="education"
        className="w-full bg-white text-[#171717] px-6 sm:px-14 py-24 sm:py-32 border-t border-white/[0.06]"
      >
        <div className="max-w-5xl mx-auto space-y-14">
          <FadeIn>
            <div className="text-[10px] uppercase tracking-[0.26em] text-white/40 mb-2">
              Academic Foundation
            </div>
            <h2 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl text-[#171717]/95">
              Education
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(data.education || []).map((edu, idx) => (
              <FadeIn
                key={idx}
                delay={idx * 70}
                className="p-7 rounded-sm bg-white/[0.03] border border-white/10 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#92ADA4]">
                    {edu.period}
                  </div>
                  <h3 className="font-serif-editorial text-2xl text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <div className="text-xs text-white/65">{edu.school}</div>
                </div>
                <p className="text-xs text-white/45 leading-relaxed border-t border-white/10 pt-4">
                  {edu.note}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* 7. CONTACT & INDEX FOOTER (#0E0E0E)                               */}
      {/* ================================================================= */}
      {currentPage === "contact" && (
      <footer
        id="contact"
        className="w-full bg-white text-[#171717] px-6 sm:px-14 py-24 border-t border-white/10"
      >
        <div className="max-w-5xl mx-auto space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-6 space-y-4">
              <div className="text-[10px] uppercase tracking-[0.26em] text-white/40">
                Contact & Representation
              </div>
              <h2 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl text-[#171717]">
                {data.profile.name}
              </h2>
              <p className="text-sm text-white/55">
                {data.profile.city} · {data.profile.baseNote}
              </p>
            </div>

            <div className="md:col-span-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <span className="text-white/45 uppercase text-[11px] tracking-[0.18em]">Personal Mail</span>
                <a href={`mailto:${data.profile.emailPersonal}`} className="text-white hover:text-[#92ADA4] transition-colors">
                  {data.profile.emailPersonal}
                </a>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <span className="text-white/45 uppercase text-[11px] tracking-[0.18em]">Work Mail</span>
                <a href={`mailto:${data.profile.emailWork}`} className="text-white hover:text-[#92ADA4] transition-colors">
                  {data.profile.emailWork}
                </a>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <span className="text-white/45 uppercase text-[11px] tracking-[0.18em]">Mobile</span>
                <a href={`tel:+91${data.profile.mobile}`} className="text-white hover:text-[#92ADA4] transition-colors">
                  +91 {data.profile.mobile}
                </a>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <span className="text-white/45 uppercase text-[11px] tracking-[0.18em]">LinkedIn</span>
                <a href={data.profile.linkedinUrl} target="_blank" rel="noreferrer" className="text-white hover:text-[#92ADA4] inline-flex items-center gap-1">
                  <span>girrajyadav30</span>
                  <IconArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2.5">
                <span className="text-white/45 uppercase text-[11px] tracking-[0.18em]">Portfolio Playlist</span>
                <a href={data.profile.youtubePlaylistUrl} target="_blank" rel="noreferrer" className="text-white hover:text-[#92ADA4] inline-flex items-center gap-1">
                  <span>YouTube Playlist</span>
                  <IconArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-white/45 uppercase text-[11px] tracking-[0.18em]">YouTube Channel</span>
                <a href={data.profile.youtubeChannelUrl} target="_blank" rel="noreferrer" className="text-white hover:text-[#92ADA4] inline-flex items-center gap-1">
                  <span>@ayushdeewan</span>
                  <IconArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-white/40 tracking-wider uppercase">
            <span>© {new Date().getFullYear()} {data.profile.name} ({data.profile.handle})</span>
            <span>Writer · Director · Producer</span>
          </div>
        </div>
      </footer>
      )}

      {/* ================================================================= */}
      {/* DEDICATED FULL-SCREEN PROJECT DETAIL PAGE (POSTER COLOR PALETTE)  */}
      {/* ================================================================= */}
      {activeFilm && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto animate-view-in"
          style={{ backgroundColor: activeFilm.bgColor, color: activeFilm.textColor }}
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-12 py-10 sm:py-16 min-h-screen flex flex-col justify-between gap-12">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveFilm(null)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] opacity-80 hover:opacity-100 cursor-pointer"
              >
                <IconArrowLeft className="w-4 h-4" />
                <span>Back to Filmography</span>
              </button>
              <span className="text-[11px] uppercase tracking-[0.2em] opacity-65">
                {activeFilm.year}
              </span>
            </div>

            {/* Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start my-auto">
              <div className="lg:col-span-5">
                <div className="w-full max-w-sm mx-auto lg:mx-0 aspect-[2/3] overflow-hidden rounded-sm shadow-2xl border border-black/15">
                  <PosterArtwork film={activeFilm} />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <div className="text-xs uppercase tracking-[0.22em]" style={{ color: activeFilm.mutedColor }}>
                    {activeFilm.format}
                  </div>
                  <h2 className="font-serif-editorial text-4xl sm:text-6xl leading-none">
                    {activeFilm.title}
                  </h2>
                </div>

                <p className="font-serif-editorial text-xl sm:text-2xl leading-relaxed opacity-90">
                  {activeFilm.synopsis}
                </p>

                {activeFilm.award && (
                  <div
                    className="font-serif-editorial font-semibold text-lg sm:text-xl leading-snug border-l-2 pl-4"
                    style={{ color: activeFilm.awardColor, borderColor: activeFilm.awardColor }}
                  >
                    {activeFilm.award}
                  </div>
                )}

                <div className="text-xs leading-relaxed opacity-75 border-t border-current/15 pt-5">
                  {activeFilm.credits}
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {activeFilm.trailerUrl && (
                    <button
                      onClick={() =>
                        setLightbox({
                          title: `${activeFilm.title} — Trailer`,
                          subtitle: activeFilm.format,
                          url: activeFilm.trailerUrl,
                          film: activeFilm
                        })
                      }
                      className="px-5 py-2.5 rounded-full bg-current/15 hover:bg-current/25 border border-current/30 text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <IconPlay className="w-3.5 h-3.5" />
                      <span>Play Trailer</span>
                    </button>
                  )}

                  {activeFilm.spotifyUrl && (
                    <a
                      href={activeFilm.spotifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-full bg-current/10 hover:bg-current/20 border border-current/25 text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors"
                    >
                      <IconMusic className="w-3.5 h-3.5" />
                      <span>{activeFilm.spotifyLabel || "Theme on Spotify"}</span>
                      <IconArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Secret Full Film Link */}
                {activeFilm.secretLinkUrl && (
                  <div className="pt-6 border-t border-current/15">
                    <button
                      onClick={() =>
                        setLightbox({
                          title: `${activeFilm.title} — Full Film`,
                          subtitle: "Secret Screening",
                          url: activeFilm.secretLinkUrl,
                          film: activeFilm
                        })
                      }
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] opacity-80 hover:opacity-100 underline underline-offset-4 cursor-pointer mr-6"
                    >
                      <IconLock className="w-3.5 h-3.5" />
                      <span>{activeFilm.secretLinkLabel || "Watch Full Film"}</span>
                    </button>

                    <a
                      href={activeFilm.secretLinkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] opacity-65 hover:opacity-100 mt-2 sm:mt-0"
                    >
                      <span>Open in Drive</span>
                      <IconArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="text-[11px] uppercase tracking-[0.2em] opacity-55">
              {data.profile.name} · {data.profile.handle}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* ROLE SUMMARY DRAWER (WRITER | DIRECTOR | PRODUCER)                */}
      {/* ================================================================= */}
      {activeRole && (
        <div
          onClick={() => setActiveRole(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#121212] text-[#F5F2EE] h-full p-8 sm:p-10 flex flex-col justify-between border-l border-white/10 animate-view-in"
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-white/45">Selected Work As</div>
                  <h3 className="font-serif-editorial text-4xl text-white mt-1">{activeRole}</h3>
                </div>
                <button
                  onClick={() => setActiveRole(null)}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <IconX className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {(data.roleWork?.[activeRole] || []).map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-5 flex items-center justify-between gap-4 group"
                  >
                    <div>
                      <div className="font-serif-editorial text-xl text-white/90 group-hover:text-[#92ADA4] transition-colors">
                        {item.title}
                      </div>
                      <div className="text-xs text-white/45 mt-0.5">{item.meta}</div>
                    </div>
                    <IconArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="text-xs text-white/40">
              {data.profile.name} · {data.profile.handle}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CINEMA LIGHTBOX (WITH SOUND ENABLED)                              */}
      {/* ================================================================= */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[75] bg-black/92 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#070707] rounded-sm overflow-hidden border border-white/15 shadow-2xl animate-view-in"
          >
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-white border-b border-white/10">
              <div className="min-w-0">
                <div className="font-serif-editorial text-lg sm:text-xl tracking-wide truncate">
                  {lightbox.title}
                </div>
                {lightbox.subtitle && (
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/45 truncate">
                    {lightbox.subtitle}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {lightbox.film && (
                  <button
                    onClick={() => {
                      const f = lightbox.film;
                      setLightbox(null);
                      setActiveFilm(f);
                    }}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white hover:text-[#0A0A0A] border border-white/15 text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer"
                  >
                    <span>Project Details</span>
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  onClick={() => setLightbox(null)}
                  aria-label="Close Video Player"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <IconX className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full bg-black">
              {(() => {
                const embed = parseVideoEmbed(lightbox.url, { muted: false, autoplay: true, controls: true });
                if (embed.type === "iframe") {
                  return (
                    <iframe
                      src={embed.src}
                      title={lightbox.title}
                      className="w-full h-full border-0"
                      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  );
                }
                if (embed.type === "video") {
                  return (
                    <video src={embed.src} controls autoPlay playsInline className="w-full h-full object-contain" />
                  );
                }
                return (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center p-8">
                    <div className="text-sm text-white/70">Open this video directly in a new tab.</div>
                    <a
                      href={lightbox.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-full bg-white text-[#0A0A0A] text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2"
                    >
                      <span>Open External Link</span>
                      <IconArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* BUILT-IN EDIT / JSON CMS DRAWER                                   */}
      {/* ================================================================= */}
      {cmsOpen && (
        <div
          onClick={() => setCmsOpen(false)}
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-md flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#141414] text-[#F5F2EE] h-full border-l border-white/10 flex flex-col animate-view-in"
          >
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-serif-editorial text-2xl">Edit & JSON CMS</h3>
                <p className="text-[11px] text-white/45 mt-0.5">
                  Edit profile, add/update films, upload posters, or export/import JSON.
                </p>
              </div>
              <button
                onClick={() => setCmsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Profile Details */}
              <div className="space-y-3">
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">Profile & Contact</div>
                <input
                  type="text"
                  placeholder="Showreel URL"
                  value={data.profile.showreelUrl}
                  onChange={(e) =>
                    setData({ ...data, profile: { ...data.profile, showreelUrl: e.target.value } })
                  }
                  className="w-full rounded-sm bg-black/50 border border-white/15 px-3.5 py-2 text-xs text-white"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Personal Mail"
                    value={data.profile.emailPersonal}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, emailPersonal: e.target.value } })
                    }
                    className="w-full rounded-sm bg-black/50 border border-white/15 px-3.5 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Work Mail"
                    value={data.profile.emailWork}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, emailWork: e.target.value } })
                    }
                    className="w-full rounded-sm bg-black/50 border border-white/15 px-3.5 py-2 text-xs text-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Mobile"
                    value={data.profile.mobile}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, mobile: e.target.value } })
                    }
                    className="w-full rounded-sm bg-black/50 border border-white/15 px-3.5 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={data.profile.city}
                    onChange={(e) =>
                      setData({ ...data, profile: { ...data.profile, city: e.target.value } })
                    }
                    className="w-full rounded-sm bg-black/50 border border-white/15 px-3.5 py-2 text-xs text-white"
                  />
                </div>
                                <textarea
                  rows={4}
                  value={data.profile.aboutText}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: {
                        ...data.profile,
                        aboutText: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-white/30"
                 />
                </div>

{/* Complete Filmography CMS */}
<div className="pt-4 border-t border-white/10 space-y-4">
  <div className="flex items-center justify-between gap-3">
    <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">
      Movies & Projects ({films.length})
    </div>
    <button
      onClick={handleAddFilm}
      className="px-3 py-1.5 rounded-full bg-[#92ADA4] text-[#0D1311] text-[10px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-1 cursor-pointer"
    >
      <IconPlus className="w-3 h-3" /> Add Movie
    </button>
  </div>
  <p className="text-[10px] text-white/40 leading-relaxed">
    Edit everything shown on each project card and detail page. Changes save automatically in this browser.
  </p>

  {films.map((film, idx) => (
    <div
      key={film.id || `cms-film-${idx}`}
      className="p-4 rounded-sm bg-white/[0.03] border border-white/10 space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[9px] uppercase tracking-[0.18em] text-white/35">Project {idx + 1}</div>
          <div className="font-serif-editorial text-lg text-white truncate">{film.title || "Untitled project"}</div>
        </div>
        <button
          onClick={() => handleDeleteFilm(film.id)}
          aria-label={`Delete ${film.title || "movie"}`}
          className="p-2 rounded-full hover:bg-red-500/20 text-white/45 hover:text-red-300 cursor-pointer shrink-0"
        >
          <IconTrash className="w-3.5 h-3.5" />
        </button>
      </div>

      {film.posterUrl && (
        <div className="flex items-center gap-3">
          <div className="w-16 aspect-[2/3] overflow-hidden rounded-sm bg-black border border-white/10 shrink-0">
            <PosterArtwork film={film} />
          </div>
          <div className="text-[10px] text-white/45">Poster preview. If it does not load, check that the Drive file is shared with “Anyone with the link”.</div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input type="text" placeholder="Movie / Project Title" value={film.title || ""}
          onChange={(e) => updateFilmField(idx, "title", e.target.value)}
          className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
        <input type="text" placeholder="Year / Institution" value={film.year || ""}
          onChange={(e) => updateFilmField(idx, "year", e.target.value)}
          className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      </div>
      <input type="text" placeholder="Format and role (e.g. Short Fiction · Writer & Director)" value={film.format || ""}
        onChange={(e) => updateFilmField(idx, "format", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      <input type="text" placeholder="Poster Image URL (Google Drive sharing link or image URL)" value={film.posterUrl || ""}
        onChange={(e) => updateFilmField(idx, "posterUrl", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      <p className="text-[10px] text-white/40">For Google Drive posters, set General access to “Anyone with the link” and Viewer.</p>

      <textarea rows={4} placeholder="Synopsis / Description shown on the project detail page" value={film.synopsis || ""}
        onChange={(e) => updateFilmField(idx, "synopsis", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white leading-relaxed" />
      <textarea rows={3} placeholder="Awards / Recognition (leave blank if none)" value={film.award || ""}
        onChange={(e) => updateFilmField(idx, "award", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white leading-relaxed" />
      <textarea rows={3} placeholder="Credits" value={film.credits || ""}
        onChange={(e) => updateFilmField(idx, "credits", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white leading-relaxed" />

      <div className="text-[9px] uppercase tracking-[0.18em] text-white/35 pt-1">Video & External Links</div>
      <input type="text" placeholder="Trailer / Movie link (YouTube, Vimeo, Drive, MP4)" value={film.trailerUrl || ""}
        onChange={(e) => updateFilmField(idx, "trailerUrl", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      <input type="text" placeholder="Full film / private screening link" value={film.secretLinkUrl || ""}
        onChange={(e) => updateFilmField(idx, "secretLinkUrl", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      <input type="text" placeholder="Full film button label (e.g. Watch Full Film)" value={film.secretLinkLabel || ""}
        onChange={(e) => updateFilmField(idx, "secretLinkLabel", e.target.value)}
        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input type="text" placeholder="Spotify / soundtrack URL" value={film.spotifyUrl || ""}
          onChange={(e) => updateFilmField(idx, "spotifyUrl", e.target.value)}
          className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
        <input type="text" placeholder="Spotify link label" value={film.spotifyLabel || ""}
          onChange={(e) => updateFilmField(idx, "spotifyLabel", e.target.value)}
          className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-2 text-xs text-white" />
      </div>

      <div className="text-[9px] uppercase tracking-[0.18em] text-white/35 pt-1">Project page colours</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[ ["Background", "bgColor"], ["Text", "textColor"], ["Award", "awardColor"], ["Muted text", "mutedColor"] ].map(([label, field]) => (
          <label key={field} className="text-[9px] text-white/45 space-y-1">
            {label}
            <input type="text" value={film[field] || ""} placeholder="#FFFFFF"
              onChange={(e) => updateFilmField(idx, field, e.target.value)}
              className="w-full rounded-sm bg-black/50 border border-white/10 px-2 py-1.5 text-[10px] text-white" />
          </label>
        ))}
      </div>
    </div>
  ))}
</div>

                {/* Awards CMS */}
                <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                    Awards & Recognition ({awards.length})
                  </span>
                  <button
                    onClick={handleAddAward}
                    className="px-3 py-1 rounded-full bg-[#92ADA4] text-[#0D1311] text-[10px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <IconPlus className="w-3 h-3" />
                    Add Award
                  </button>
                </div>

                {awards.map((award, idx) => (
                  <div
                    key={award.id || `cms-award-${idx}`}
                    className="p-4 rounded-sm bg-white/[0.03] border border-white/10 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        placeholder="Award Title"
                        value={award.title || ""}
                        onChange={(e) => {
                          const next = [...awards];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setData({ ...data, awards: next });
                        }}
                        className="font-serif-editorial text-lg bg-transparent border-b border-transparent focus:border-white/30 focus:outline-none text-white w-full"
                      />
                      <button
                        onClick={() => handleDeleteAward(award.id)}
                        aria-label="Delete Award"
                        className="p-1.5 rounded-full hover:bg-red-500/20 text-white/45 hover:text-red-300 cursor-pointer shrink-0"
                      >
                        <IconTrash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="Category (e.g. Winner — Best Short Film)"
                        value={award.category || ""}
                        onChange={(e) => {
                          const next = [...awards];
                          next[idx] = { ...next[idx], category: e.target.value };
                          setData({ ...data, awards: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Festival / Body"
                        value={award.festival || ""}
                        onChange={(e) => {
                          const next = [...awards];
                          next[idx] = { ...next[idx], festival: e.target.value };
                          setData({ ...data, awards: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        placeholder="Location"
                        value={award.location || ""}
                        onChange={(e) => {
                          const next = [...awards];
                          next[idx] = { ...next[idx], location: e.target.value };
                          setData({ ...data, awards: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Year"
                        value={award.year || ""}
                        onChange={(e) => {
                          const next = [...awards];
                          next[idx] = { ...next[idx], year: e.target.value };
                          setData({ ...data, awards: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Film Title"
                        value={award.filmTitle || ""}
                        onChange={(e) => {
                          const next = [...awards];
                          next[idx] = { ...next[idx], filmTitle: e.target.value };
                          setData({ ...data, awards: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* JSON Import / Export */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                  Work Experience ({experiences.length})
                </div>
                {experiences.map((exp, idx) => (
                  <div
                    key={`cms-exp-${idx}`}
                    className="p-4 rounded-sm bg-white/[0.03] border border-white/10 space-y-2.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="Role Title"
                        value={exp.role || ""}
                        onChange={(e) => {
                          const next = [...experiences];
                          next[idx] = { ...next[idx], role: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Period (e.g. Jan 2026 – Feb 2026)"
                        value={exp.period || ""}
                        onChange={(e) => {
                          const next = [...experiences];
                          next[idx] = { ...next[idx], period: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="Project / Production"
                        value={exp.project || ""}
                        onChange={(e) => {
                          const next = [...experiences];
                          next[idx] = { ...next[idx], project: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Organization"
                        value={exp.org || ""}
                        onChange={(e) => {
                          const next = [...experiences];
                          next[idx] = { ...next[idx], org: e.target.value };
                          setData({ ...data, experience: next });
                        }}
                        className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Bullet points (one per line)"
                      value={(Array.isArray(exp.bullets) ? exp.bullets : exp.details ? [exp.details] : []).join("\n")}
                      onChange={(e) => {
                        const next = [...experiences];
                        next[idx] = {
                          ...next[idx],
                          bullets: e.target.value.split("\n").filter((l) => l.trim() !== "")
                        };
                        setData({ ...data, experience: next });
                      }}
                      className="w-full rounded-sm bg-black/50 border border-white/10 px-3 py-1.5 text-xs text-white leading-relaxed"
                    />
                  </div>
                ))}
              </div>

              {/* JSON Import / Export */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                <button
                  onClick={handleExportJson}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <IconDownload className="w-3.5 h-3.5" />
                  Export JSON
                </button>
                <button
                  onClick={() => jsonFileRef.current?.click()}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <IconUpload className="w-3.5 h-3.5" />
                  Import JSON
                </button>
                <input
                  ref={jsonFileRef}
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={handleImportJson}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}