export type OverlayPosition = {
  x: number;
  y: number;
  width: number;
};

export type Section = {
  id: string;
  label: string;
  type: "video" | "gallery" | "gift" | "rsvp";
  video?: string;
  background?: string;
  overlay?: "countdown" | "maps";
  overlayPosition?: OverlayPosition;
  aspectRatio?: number;
};

export type BankAccount = {
  bank: string;
  number: string;
  name: string;
};

export type NavigationIcon =
  | "home"
  | "couple"
  | "event"
  | "location"
  | "gallery"
  | "gift"
  | "rsvp";

export type NavigationItem = {
  id: string;
  label: string;
  icon: NavigationIcon;
};

export const wedding = {
  couple: "Yayu & Arull",

  date: "Sabtu, 26 Desember 2026",

  target: "2026-12-26T08:00:00+07:00",

  background: "/assets/images/background.jpeg",

  cover: "/assets/images/share-cover.jpeg",

  bride: {
    nickname: "Yayu",
    name: "Yayu Sopiani",
    parents:
      "Bapak Aep Saepul Rohman (Alm.) & Ibu Tati Susilawati (Almh.)",
    description: "Putri kelima dari lima bersaudara",
  },

  groom: {
    nickname: "Arull",
    name: "Syahrul Nuryansyah",
    parents:
      "Bapak Iyan Qavliyan Sunda & Ibu Siti Aisyah",
    description: "Putra pertama dari dua bersaudara",
  },

  theme: {
    primary: "#30391E",
    secondary: "#505B35",
    background: "#F4E7D2",
    text: "#252B19",
    accent: "#C1A36B",
    active: "#F2D9A6",
    border: "#B49B68",
    inputBackground: "#FFFDF7",
    inputText: "#252B19",
    navigation: "#30391E",
    navigationText: "#FFF8EB",
    button: "#30391E",
    buttonText: "#FFF8EB",
    maxWidth: "480px",
  },

  opening: {
    enabled: true,

    video: "/assets/videos/IMG_01.mp4",

    aspectRatio: 9 / 16,

    guestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",

    defaultGuest: "Tamu Undangan",

    buttonText: "Buka Undangan",

    position: {
      x: 50,
      y: 81,
      width: 88,
    },
  },

  music: {
    enabled: true,

    src: "/assets/audio/here-there-and-everywhere.mp3",

    title: "Here, There and Everywhere - The Beatles",

    volume: 0.7,

    startAt: 0,

    loop: true,
  },

  event: {
    venue: "Villa Ciongong 'Ade Baruno'",

    address:
      "Jl. Raya Cisompet, Depok, Kec. Cisompet, Kabupaten Garut, Jawa Barat 44174.",

    akad: {
      date: "Sabtu, 26 Desember 2026",
      time: "08.00 WIB",
    },

    reception: {
      date: "Sabtu, 26 Desember 2026",
      time: "13.00 WIB",
    },

    mapsUrl:
      "https://maps.app.goo.gl/4hauQ2BSPxXTWMDe8?g_st=ac",

    mapsButtonText: "Lokasi Acara",
  },

  sections: [
    {
      id: "home",
      label: "Home",
      type: "video",
      video: "/assets/videos/IMG_02.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "quote",
      label: "Wedding Quote",
      type: "video",
      video: "/assets/videos/IMG_03.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "couple",
      label: "Bride & Groom",
      type: "video",
      video: "/assets/videos/IMG_04.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "event",
      label: "Save the Date",
      type: "video",
      video: "/assets/videos/IMG_05.mp4",
      aspectRatio: 9 / 16,

      overlay: "countdown",

      overlayPosition: {
        x: 50,
        y: 79,
        width: 64,
      },
    },
    {
      id: "location",
      label: "Lokasi Akad & Resepsi",
      type: "video",
      video: "/assets/videos/IMG_06.mp4",
      aspectRatio: 9 / 16,

      overlay: "maps",

      overlayPosition: {
        x: 50,
        y: 54,
        width: 45,
      },
    },
    {
      id: "dress-code",
      label: "Dress Code",
      type: "video",
      video: "/assets/videos/IMG_07.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "story",
      label: "Love Story",
      type: "video",
      video: "/assets/videos/IMG_08.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "timeline",
      label: "Our Timeline",
      type: "video",
      video: "/assets/videos/IMG_09.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "private-invitation",
      label: "Private Invitation",
      type: "video",
      video: "/assets/videos/IMG_10.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "gallery",
      label: "Our Moments",
      type: "gallery",
    },
    {
      id: "gift",
      label: "Wedding Gift",
      type: "gift",
    },
    {
      id: "rsvp",
      label: "RSVP",
      type: "rsvp",
    },
    {
      id: "closing",
      label: "Closing",
      type: "video",
      video: "/assets/videos/IMG_11.mp4",
      aspectRatio: 9 / 16,
    },
  ] as Section[],

  navigation: {
    enabled: true,

    items: [
      {
        id: "home",
        label: "Home",
        icon: "home",
      },
      {
        id: "couple",
        label: "Couple",
        icon: "couple",
      },
      {
        id: "event",
        label: "Event",
        icon: "event",
      },
      {
        id: "location",
        label: "Map",
        icon: "location",
      },
      {
        id: "gallery",
        label: "Gallery",
        icon: "gallery",
      },
      {
        id: "gift",
        label: "Gift",
        icon: "gift",
      },
      {
        id: "rsvp",
        label: "RSVP",
        icon: "rsvp",
      },
    ] as NavigationItem[],

    aliases: {
      quote: "home",
      "dress-code": "location",
      story: "location",
      timeline: "location",
      "private-invitation": "location",
      closing: "rsvp",
    } as Record<string, string>,
  },

  gallery: [
    "/assets/images/gallery/gallery-01.jpg",
    "/assets/images/gallery/gallery-02.jpg",
    "/assets/images/gallery/gallery-03.png",
  ] as string[],

  accounts: [
    {
      bank: "SeaBank",
      number: "901270189729",
      name: "Yayu Sopiani",
    },
    {
      bank: "BCA",
      number: "3790559036",
      name: "Syahrul Nuryansyah",
    },
  ] as BankAccount[],

  gift: {
    title: "Wedding Gift",

    description:
      "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening berikut:",

    address:
      "Yayu Sopiani — Kp. Ciguntur RT 002/RW 003, Ds. Sukamukti, Kec. Cisompet, Kab. Garut, Jawa Barat, Indonesia.",

    showAddress: true,

    defaultExpanded: false,
  },

  rsvp: {
    enabled: true,

    apiUrl: "https://script.google.com/macros/s/AKfycbzl0wXVPNnxLo77c196eXlnPk3Hh5DEU9Ycfu3vOwLtU2UfyEUQ8szl3Xd1EmtSZ2R1/exec",

    title: "Konfirmasi Kehadiran dan Ucapan Doa",

    wishesTitle: "Ucapan Tamu",

    maxGuests: 5,

    submitText: "Kirim",
  },
};