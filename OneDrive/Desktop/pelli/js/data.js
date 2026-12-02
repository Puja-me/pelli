/* ============================================================
   EDIT THIS FILE to change anything on the website.
   Every date, time, venue, link and video lives here.
   ============================================================ */
window.SITE = {
  couple: { groom: "Hemanth", bride: "Uma Lakshmi Sai", short: "H & S" },
  whatsapp: { number: "919390372030", display: "+91 93903 72030" },
  // The countdown counts down to the first celebration that has a date.
  venues: {
    "haldi-sangeet": {
      name: "Singu Mini Functionhall A/C",
      address: "SH 45, Venugonda, Chilakaluripet, Andhra Pradesh 522616",
      plus: "35RC+C3R",
      link: "https://maps.app.goo.gl/Bcb7Zd1f4mGE5vfb9",
      embedQuery: "Singu Mini Functionhall A/C, Venugonda, Chilakaluripet, Andhra Pradesh 522616",
      hosts: "Haldi & Sangeet"
    },
    "wedding": {
      name: "Nannapaneni Venkataratnam Conventions",
      address: "Chilakaluripet, Andhra Pradesh 522616",
      plus: "35W8+JF6",
      link: "https://maps.app.goo.gl/QzWk2ihwwLe99YtM6",
      embedQuery: "Nannapaneni Venkataratnam Conventions, Chilakaluripet, Andhra Pradesh 522616",
      hosts: "The Wedding"
    }
  },
  events: [
    {
      id: "engagement", name: "Engagement", tag: "The beginning", color: "#c9a24b",
      blurb: "The ring, the blessings and the first official selfie of the season.",
      date: null,            // e.g. "2026-12-10"  (leave null until confirmed)
      time: null,            // e.g. "18:00"
      timeLabel: null,       // e.g. "6:00 PM onwards"
      venue: null,           // "haldi-sangeet" or "wedding" or add a new venue above
      dress: "To be announced",
      meme: "Ring ring. Who is calling? Destiny, mama."
    },
    {
      id: "haldi", name: "Haldi", tag: "Day 1 · Ceremony", color: "#f7b500",
      blurb: "The turmeric, face-painting, everyone-ends-up-yellow ceremony.",
      date: "2026-12-16", time: "16:00", timeLabel: "4:00 PM onwards", durationHrs: 3,
      venue: "haldi-sangeet",
      dress: "Wear yellow. Wear clothes you are ready to lose.",
      meme: "Free facial, mama. No appointment needed."
    },
    {
      id: "sangeet", name: "Sangeet", tag: "Day 1 · Night out", color: "#e2457e",
      blurb: "Music, dance floor and zero shame. Same venue, same day, new outfit.",
      date: "2026-12-16", time: "19:00", timeLabel: "7:00 PM", durationHrs: 4,
      venue: "haldi-sangeet",
      dress: "Ethnic glam. Comfortable shoes, serious dance energy.",
      meme: "Do not stop the DJ, mama! Uncles may attempt signature steps."
    },
    {
      id: "wedding", name: "The Wedding", tag: "Day 2 · The big day", color: "#a0305c",
      blurb: "Silk, jasmine, rituals and a very long dinner.",
      date: "2026-12-17", time: "20:08", timeLabel: "8:08 PM (muhurtham) · dinner that day", durationHrs: 4,
      venue: "wedding",
      dress: "Traditional. Silk, kurtas and a waistband you can loosen.",
      meme: "Muhurtham: 8:08 PM sharp. The priest has checked the panchangam twice."
    }
  ],
  videos: [
    { id: "full-invite",  title: "The Shaadi Cab Invitation", sub: "The full invitation · 45 sec", file: "videos/full-invite.mp4",  poster: "posters/full-invite.jpg", featured: true },
    { id: "save-the-date", title: "Save the Date",            sub: "Hemanth & Uma Lakshmi Sai · 32 sec", file: "videos/save-the-date.mp4", poster: "posters/save-the-date.jpg" },
    { id: "haldi",        title: "Haldi",                     sub: "Wed 16 Dec · 4 PM onwards",   file: "videos/haldi.mp4",         poster: "posters/haldi.jpg" },
    { id: "sangeet",      title: "Sangeet",                   sub: "Wed 16 Dec · 7 PM",           file: "videos/sangeet.mp4",       poster: "posters/sangeet.jpg" },
    { id: "wedding",      title: "The Wedding",               sub: "Thu 17 Dec · 8:08 PM",        file: "videos/wedding.mp4",       poster: "posters/wedding.jpg" },
    { id: "ride-receipt", title: "Ride Receipt & RSVP",       sub: "Your e-ticket · venues & RSVP", file: "videos/ride-receipt.mp4", poster: "posters/ride-receipt.jpg" }
    // Engagement video: add { id:"engagement", title:"Engagement", sub:"...", file:"videos/engagement.mp4", poster:"posters/engagement.jpg" }
  ]
};
