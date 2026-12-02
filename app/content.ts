// Every claim here comes from the App Store listing (the camera repo, docs/aso/app-store-metadata.md).
export const SITE = "https://thecamera.finalcommit.dev";
export const APP_STORE = "https://apps.apple.com/us/app/the-camera-god-mode/id6834465465";
export const REPO = "https://github.com/Cypherscamera/thecamera-website";
export const ISSUES = `${REPO}/issues`;

export const features = [
  { title: "Multicam", items: ["Front and back cameras at the same time", "Picture-in-picture and split views", "Multiple views recorded as separate files"] },
  {
    title: "Manual",
    items: ["Shutter priority, ISO priority, or full manual", "Shutter angle, white balance, and focus", "23.98 to 120 fps; HD, 4K, and Open Gate", "ProRes, HEVC, and H.264 where supported", "HEVC proxy recording"],
  },
  { title: "Looks", items: ["54 built-in LUTs, from Digicam 2003 to film looks", "Log-to-Rec.709 LUTs for pro workflows", "Import your own .cube LUTs"] },
  {
    title: "Lenses",
    items: ["21 lens effects: macro, portrait, fisheye, tilt-shift", "Split diopter, polarizer, ND grad, anamorphic flare", "Star filter, Pro-Mist, halation, light leak", "Vintage, pinhole, infrared, night vision, and more"],
  },
  {
    title: "Monitoring",
    items: ["Histogram, waveform, RGB parade, vectorscope", "Zebra, focus peaking, and false colour", "Frame guides: 2.39, 1.85, 9:16, and more", "Audio meters, external and wireless mics, wind reduction"],
  },
  {
    title: "On set",
    items: ["Timecode: time of day or record run", "Slate with reel, scene, and take", "Pose guide: 300 references on the viewfinder", "Teleprompter from the Dynamic Island", "Siri Shortcuts; clean HDMI and USB-C monitor out"],
  },
];

export const plans = [
  { name: "Monthly", price: "$7.99", per: "month", note: "Cancel any time in iPhone Settings." },
  { name: "Yearly", price: "$49.99", per: "year", note: "Starts with a 1-week free trial." },
];

export const faq = [
  {
    q: "How do I record the front and back camera at the same time on iPhone?",
    a: "Open The Camera: God Mode, choose a picture-in-picture or split multicam view, and start recording. Both cameras record at once. Simultaneous capture needs an iPhone that supports it; on other models the app shows a notice.",
  },
  { q: "Is there an iPhone camera app with LUTs?", a: "Yes. The Camera: God Mode includes 54 built-in LUTs, from everyday retro looks to log-to-Rec.709 LUTs for pro workflows, and imports your own .cube files." },
  { q: "How do I get a digicam look on iPhone?", a: "Pick a built-in retro LUT such as Digicam 2003 or Digicam 2008, then add lens effects like light leak or vintage to finish the look." },
  { q: "Does it have manual controls for video?", a: "Yes. Shutter priority, ISO priority, and full manual, plus shutter angle, white balance, and focus. Frame rates run from 23.98 to 120 fps in HD, 4K, and Open Gate." },
  { q: "Does it include a teleprompter?", a: "Yes. The teleprompter drops from the Dynamic Island, so you can read your script while you record." },
  { q: "Which iPhones does it run on?", a: "iPhone only, on iOS 26 or later. It is optimized for iPhone Duo, with layouts for the inner and outer screens." },
  { q: "How much does it cost?", a: "The Camera Pro is $7.99 per month, or $49.99 per year with a 1-week free trial. The whole app requires an active subscription, billed through your Apple ID." },
  { q: "Does it collect my data or need an account?", a: "No account and no tracking. Camera, microphone, and photo access are used on your device only, and your footage stays on your device. Purchases are handled by Apple." },
];
