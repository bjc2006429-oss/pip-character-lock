import { mkdirSync, writeFileSync } from "node:fs";

// One reusable formula: lock Pip's anchors first, then prompt, cuts, voice and finish.
const formula = [
  "ANCHOR Pip,9: round face,copper bob,teal star clip LEFT,7 freckles,mustard hoodie,navy shorts,red sneakers,1:2.5 head:body.",
  "1 LOCK: sheet=front/side/back/3-4+6 expressions+4 poses; palette #F2A03D/#1B7F7A/#26355D/#D64541; PIP_REF_v1.png. LoRA 25 imgs/800 steps/lr1e-4,trigger pipchar. Never flip clip/part/colors.",
  '2 PROMPT: "pipchar,[action],[scene],35mm eye-level medium,soft daylight,Pixar-3D clay,clean silhouette --ar16:9 --seed4217 --cref PIP_REF_v1 --cw85 --sref STYLE_v1" Neg:extra fingers,morphing face,outfit swap,text.',
  "3 CUTS: max3s/shot; same seed+cref all shots; match end/start pose; prop in/out list; lock bg plate,parallax only.",
  "4 VOICE: clone 60s clean,pitch+2st,speed.95;2.5 words/s,.3s/comma; lip-sync after picture-lock,phoneme-check close-ups; music-22LUFS,SFX on action frame,room-tone bed.",
  "5 FINISH: Topaz2x,24>48fps pans only,deflicker,denoise15,1080p H.264 16Mbps sRGB.",
  "CHECK/shot: face?clip-left?hex?voice? Drift:cw95,motion.3,regen close-up>wide.",
].join("\n");

if (formula.length < 1 || formula.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${formula.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(formula);
