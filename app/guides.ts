// Search landing pages. Titles and metas follow docs/aso/search-demand-research.md (the camera repo); every claim is
// checked against the shipped build (LUT files, CaptureSessionConfiguration max 4 views, Apple Log device gate).
export type Guide = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  points: string[];
  steps?: string[];
  table?: { asOf: string; head: string[]; rows: string[][]; note: string };
  faq: { q: string; a: string }[];
  related: string[];
};

const TRIAL = "The Camera Pro costs $7.99 per month, or $49.99 per year with a 1-week free trial on the yearly plan. The whole app needs an active subscription, billed through your Apple ID, and you can cancel in iPhone Settings at least 24 hours before the period ends.";

export const guides: Guide[] = [
  {
    slug: "multicam",
    nav: "Multicam",
    title: "Multicam Recording App for iPhone: Front and Back at Once",
    description: "Record front and back iPhone cameras together. Picture-in-picture or split screen, up to four views, saved as separate files.",
    h1: "Front and back. Recording at once.",
    answer: "The Camera: God Mode records the iPhone's front and back cameras at the same time, in picture-in-picture or split-screen layouts, and records each view to its own file.",
    points: [
      "Front and back cameras recording simultaneously",
      "Picture-in-picture, two-way split, and three-way split layouts",
      "Up to four camera views in one session",
      "Each view records to its own file for editing",
      "Full manual controls, LUTs, and monitoring on every view",
    ],
    faq: [
      {
        q: "Can an iPhone record front and back cameras at once?",
        a: "Yes, with a multicam app. The built-in Camera app records one camera at a time, but iOS lets apps run several cameras together on supported iPhones. The Camera: God Mode uses this to record the front and back cameras at once, in picture-in-picture or split screen.",
      },
      {
        q: "Which iPhones support simultaneous multicam?",
        a: "The app needs iOS 26 or later and an iPhone whose hardware supports multi-camera capture. It checks this on launch: if your iPhone cannot run two cameras together, the app tells you and keeps working with a single camera, so you never lose the rest of its tools.",
      },
      {
        q: "Are the two cameras saved as separate files?",
        a: "Yes. Each view records to its own file, so every angle stays clean for editing in Final Cut Pro, Premiere Pro, DaVinci Resolve, or CapCut. Line the clips up on your timeline and cut between them, or build your own picture-in-picture with full control over size and position.",
      },
    ],
    related: ["how-to-record-front-and-back-camera", "manual-video-camera", "teleprompter-dynamic-island"],
  },
  {
    slug: "how-to-record-front-and-back-camera",
    nav: "Front + back how-to",
    title: "Simultaneous Front and Back Recording on iPhone: How It Works",
    description: "How to film front and back iPhone cameras together: layouts, separate-file export, and which iPhones support it.",
    h1: "How to record front and back at once.",
    answer: "To record the front and back cameras at the same time on iPhone, use a multicam app such as The Camera: God Mode, pick a picture-in-picture or split layout, and press record.",
    points: ["Works on iPhones that support multi-camera capture, on iOS 26 or later", "Picture-in-picture or split-screen layouts", "Up to four views, each saved as its own file"],
    steps: [
      "Install The Camera: God Mode from the App Store and allow camera and microphone access.",
      "Add a second view and choose the front camera. It lands as picture-in-picture.",
      "Prefer a split screen? Put the views in the top and bottom slots instead.",
      "Set exposure, a LUT, or a lens effect if you want one.",
      "Press record. Both cameras record at once, each to its own file.",
    ],
    faq: [
      {
        q: "Can the stock iPhone Camera app record both cameras?",
        a: "No. The built-in Camera app records one camera at a time. To film your face and the scene together you need a multicam app. The Camera: God Mode records the front and back cameras simultaneously and adds manual controls, LUTs, and a teleprompter on top.",
      },
      {
        q: "What if my iPhone does not support multicam?",
        a: "Multi-camera capture depends on the iPhone's hardware. The app checks for support when it starts. If your model cannot run two cameras together, it shows a notice and records with one camera, with manual controls, LUTs, lens effects, and monitoring still available.",
      },
      {
        q: "Is there a free version or trial?",
        a: TRIAL,
      },
    ],
    related: ["multicam", "duo-foldable", "manual-video-camera"],
  },
  {
    slug: "digicam-camera-app",
    nav: "Digicam looks",
    title: "Digicam Camera App: Y2K, CCD and Retro Video Looks",
    description: "Digicam and camcorder looks for iPhone video: Digicam 2003, Digicam 2008 and Camcorder 2005 presets, plus lens effects.",
    h1: "Built-in retro digicam looks.",
    answer: "The Camera: God Mode gives iPhone video a Y2K digicam look with built-in LUTs such as Digicam 2003, Digicam 2008, and Camcorder 2005, finished with lens effects like light leak and halation.",
    points: [
      "Retro LUTs: Digicam 2003, Digicam 2008, Camcorder 2005, Flip Phone VGA, Chrome 64, Instant Film, Retro 70s",
      "Applied live while you frame, on video, not just photos",
      "Lens effects to finish the look: light leak, halation, vintage, Pro-Mist, pinhole",
      "54 built-in LUTs in all, plus your own .cube files",
    ],
    faq: [
      {
        q: "How do I get a digicam look on iPhone?",
        a: "Open The Camera: God Mode and pick a retro LUT such as Digicam 2003 or Digicam 2008. The look applies live while you frame. Add a lens effect like light leak, halation, or vintage to finish it, then record video with the look already in place.",
      },
      {
        q: "Does it do retro looks for video or only photos?",
        a: "Video. Most digicam apps are photo filters. The Camera: God Mode is a video camera first, so its retro looks, including Camcorder 2005 and Flip Phone VGA, apply to footage as you record, alongside manual exposure, frame rates up to 120 fps, and multicam.",
      },
      { q: "Is there a free version or trial?", a: TRIAL },
    ],
    related: ["lens-effects", "apple-log-lut", "multicam"],
  },
  {
    slug: "apple-log-lut",
    nav: "Log + LUTs",
    title: "Log Video and LUT App for iPhone: Apple Log to Rec.709",
    description: "Apple Log to Rec.709 LUTs and 54 built-in LUTs for iPhone. Import custom .cube LUTs and grade live while you shoot.",
    h1: "54 looks, from retro to log.",
    answer: "The Camera: God Mode shoots Apple Log on iPhones that support it (iPhone 15 Pro and later), ships Apple Log to Rec.709 conversion LUTs among 54 built-in LUTs, and imports your own .cube files.",
    points: [
      "Apple Log capture on supported iPhones (iPhone 15 Pro and later)",
      "Log conversions: Apple Log to Rec709, Rec709 Punchy, Rec709 Soft, Theatrical Print, Bleach Bypass",
      "54 built-in LUTs, from film looks to everyday retro looks",
      "Import custom 3D .cube LUTs from your colorist",
      "Monitor through the LUT while you frame",
    ],
    faq: [
      {
        q: "Which iPhones can record Apple Log?",
        a: "Apple Log is a hardware feature of iPhone 15 Pro, iPhone 15 Pro Max, and later Pro models. The Camera: God Mode offers Apple Log where your iPhone supports it. On other iPhones you can still grade live with all 54 built-in LUTs and your imported .cube files.",
      },
      {
        q: "Where do I get an Apple Log to Rec.709 LUT?",
        a: "It is built in. The Camera: God Mode includes Apple Log to Rec709 plus Punchy and Soft variants, and Apple Log to Theatrical Print and Bleach Bypass conversions. Pick one to monitor a normal-looking image while you shoot log, with no separate download or desktop step.",
      },
      {
        q: "Can I import my own .cube LUTs?",
        a: "Yes. Import any standard 3D .cube LUT, such as a show LUT from your colorist or one you built in DaVinci Resolve, and apply it live in the viewfinder. Imported LUTs sit alongside the 54 built-in looks and stay on your device.",
      },
    ],
    related: ["manual-video-camera", "digicam-camera-app", "compare"],
  },
  {
    slug: "manual-video-camera",
    nav: "Manual video",
    title: "Manual Video Camera App for iPhone: Shutter, ISO, Focus",
    description: "Full manual iPhone video: shutter angle, ISO, white balance, focus, 23.98 to 120 fps, zebra, focus peaking, waveform.",
    h1: "Full manual controls, your way.",
    answer: "The Camera: God Mode gives iPhone video full manual control: shutter priority, ISO priority, or full manual with shutter angle, white balance, and focus, at 23.98 to 120 fps.",
    points: [
      "Shutter priority, ISO priority, or full manual",
      "Shutter angle, white balance, and manual focus",
      "23.98 to 120 fps; HD, 4K, and Open Gate",
      "ProRes, HEVC, and H.264 where your iPhone supports them, plus HEVC proxies",
      "Histogram, waveform, RGB parade, vectorscope, zebra, focus peaking, false colour",
      "Timecode and a slate with reel, scene, and take",
    ],
    faq: [
      {
        q: "Can I set shutter angle on iPhone?",
        a: "Yes. The Camera: God Mode lets you work in shutter angle, the way cinema cameras do, as well as shutter speed. Use shutter priority to lock motion blur while ISO adjusts, ISO priority to lock noise, or full manual to set both yourself, with white balance and focus.",
      },
      {
        q: "Does it have zebra, focus peaking, and a waveform?",
        a: "Yes. Pro monitoring includes a histogram, waveform, RGB parade, vectorscope, zebra stripes, focus peaking, and false colour, plus frame guides such as 2.39, 1.85, and 9:16. Audio meters, external and wireless mic selection, and wind reduction cover sound, so you can check exposure, focus, and levels without leaving the viewfinder.",
      },
      {
        q: "Does it record ProRes?",
        a: "Yes, where your iPhone supports it. The app records ProRes, HEVC, or H.264 depending on the model, and can record an HEVC proxy alongside for faster editing. Resolutions run from HD to 4K and Open Gate, at 23.98 to 120 fps where the hardware allows.",
      },
    ],
    related: ["apple-log-lut", "multicam", "compare"],
  },
  {
    slug: "teleprompter-dynamic-island",
    nav: "Teleprompter",
    title: "Teleprompter on Dynamic Island: iPhone Camera Script App",
    description: "A teleprompter that drops from the iPhone Dynamic Island while you record, with timecode, slate, and pose guide in one camera app.",
    h1: "Teleprompter from the Dynamic Island.",
    answer: "The Camera: God Mode has a teleprompter that drops from the iPhone's Dynamic Island, so you read your script next to the front camera while you record.",
    points: [
      "Script drops from the Dynamic Island, right by the front camera",
      "Read your script while you record",
      "Slate with reel, scene, and take; timecode by time of day or record run",
      "Pose guide: 300 pose references on the viewfinder",
    ],
    faq: [
      {
        q: "Can I use a teleprompter while recording on iPhone?",
        a: "Yes. In The Camera: God Mode the teleprompter drops from the Dynamic Island and stays up while you record, so your eyes stay close to the front camera lens. It works alongside multicam, manual controls, and LUTs, so you do not need a second app for your script.",
      },
      {
        q: "Why put the teleprompter in the Dynamic Island?",
        a: "The Dynamic Island sits right next to the front camera. Reading from there keeps your eyeline near the lens, so you look at the viewer instead of off to the side. It also keeps the script out of the middle of your frame while you check your shot.",
      },
      { q: "Is there a free version or trial?", a: TRIAL },
    ],
    related: ["multicam", "manual-video-camera", "duo-foldable"],
  },
  {
    slug: "lens-effects",
    nav: "Lens effects",
    title: "Cinematic Lens Effects App for iPhone: Anamorphic, Tilt-Shift",
    description: "21 lens effects for iPhone video: anamorphic flare, tilt-shift, fisheye, macro, halation, Pro-Mist, light leak, night vision.",
    h1: "21 lens effects, live in the viewfinder.",
    answer: "The Camera: God Mode adds 21 lens effects to iPhone video, including anamorphic flare, tilt-shift, fisheye, split diopter, Pro-Mist, halation, and light leak, applied live as you record.",
    points: [
      "Optics: macro, portrait, fisheye, tilt-shift, split diopter, pinhole",
      "Filters: polarizer, ND grad, star filter, Pro-Mist",
      "Glow and flare: anamorphic flare, halation, light leak",
      "Looks: vintage, infrared, night vision, and more",
      "Stacks with 54 LUTs and full manual controls",
    ],
    faq: [
      {
        q: "Can I get an anamorphic look on iPhone?",
        a: "Yes. The Camera: God Mode includes an anamorphic flare effect, plus frame guides such as 2.39 for a widescreen composition. Combine it with a film LUT and a slower shutter angle for a cinematic look, applied live in the viewfinder so you see the result before you record.",
      },
      {
        q: "Do the effects work on video?",
        a: "Yes. All 21 lens effects apply to video as you record, not afterwards. They stack with the built-in LUTs, manual exposure, and multicam, so you can shoot a tilt-shift or Pro-Mist look straight out of the phone without a separate editing step.",
      },
      { q: "Is there a free version or trial?", a: TRIAL },
    ],
    related: ["digicam-camera-app", "apple-log-lut", "manual-video-camera"],
  },
  {
    slug: "duo-foldable",
    nav: "iPhone Duo",
    title: "Foldable iPhone Duo Camera App: Full Manual Video Controls",
    description: "A manual video camera optimized for the foldable iPhone Duo: full controls, LUTs, and monitoring on the inner and outer screens.",
    h1: "Optimized for iPhone Duo.",
    answer: "The Camera: God Mode is optimized for the foldable iPhone Duo, with layouts for both the inner and outer screens, and brings full manual video, multicam, and LUTs to it.",
    points: [
      "Layouts for the inner and outer screens",
      "Full manual video, multicam, 54 LUTs, and pro monitoring",
      "Clean HDMI and USB-C external monitor output",
      "Siri Shortcuts support",
    ],
    faq: [
      {
        q: "Does The Camera work on iPhone Duo?",
        a: "Yes. The Camera: God Mode is optimized for iPhone Duo and lays out its viewfinder and controls for both the inner and outer screens. Every feature carries over: multicam, full manual controls, 54 LUTs, lens effects, pro monitoring, and the Dynamic Island teleprompter.",
      },
      {
        q: "Can I use an external monitor?",
        a: "Yes. The app sends a clean feed over HDMI or USB-C to an external monitor, without the on-screen controls, so a director or client can watch the shot while you operate the camera. It works on iPhone Duo and on other supported iPhones running iOS 26.",
      },
      { q: "Is there a free version or trial?", a: TRIAL },
    ],
    related: ["multicam", "manual-video-camera", "how-to-record-front-and-back-camera"],
  },
  {
    slug: "compare",
    nav: "Compare apps",
    title: "iPhone Pro Video App Comparison: Multicam, LUTs, Teleprompter",
    description: "Compare The Camera with other pro iPhone video apps on multicam, LUTs, retro looks, and teleprompter, and pick the right app.",
    h1: "How it compares.",
    answer: "The Camera: God Mode combines front-and-back multicam, full manual video, 54 LUTs with Apple Log conversion, retro digicam looks, and a Dynamic Island teleprompter in one subscription app.",
    points: [
      "Pick a free pro app if you only need manual video and log",
      "Pick a dual-camera app if you only need front and back at once",
      "Pick a retro filter app if you only shoot photos",
      "Pick The Camera if you want all of it in one place, on video",
    ],
    table: {
      asOf: "December 1, 2026",
      head: ["App", "Known for", "Price (US, as listed)"],
      rows: [
        ["The Camera: God Mode", "Multicam + manual video + 54 LUTs + retro looks + teleprompter", "$7.99/mo or $49.99/yr (1-week trial)"],
        ["Blackmagic Camera", "Pro manual video, log, LUTs", "Free"],
        ["Final Cut Camera", "Pro manual video, ProRes, log (Apple)", "Free"],
        ["Kino", "Cinematic presets, Apple Log, .cube import", "Paid (one-time)"],
        ["DoubleTake", "Front and back recording", "Free with in-app purchases"],
        ["MultiCam+", "Front and back recording, PiP and split", "$1.99"],
        ["Dazz Cam", "Retro film and digicam photo filters", "Free with in-app purchases"],
      ],
      note: "Other apps' details are from their public listings and press as of the date above; prices vary by country and change. Check each App Store listing before you buy. App names are trademarks of their owners.",
    },
    faq: [
      {
        q: "What is a good alternative to free pro camera apps?",
        a: "Free pro apps cover manual video and log well. Choose The Camera: God Mode if you also want front-and-back multicam, retro digicam looks, 21 lens effects, a pose guide, and a Dynamic Island teleprompter in the same app, at $7.99 per month or $49.99 per year.",
      },
      {
        q: "Which app records both cameras and has manual controls?",
        a: "The Camera: God Mode records the front and back cameras together and keeps full manual control, with shutter priority, ISO priority, or full manual, shutter angle, white balance, and focus, plus LUTs and pro monitoring. Each camera records to its own file, ready to edit.",
      },
      { q: "Is there a free version or trial?", a: TRIAL },
    ],
    related: ["multicam", "apple-log-lut", "manual-video-camera"],
  },
];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
