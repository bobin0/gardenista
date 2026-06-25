import {
  Sprout,
  Trees,
  Droplets,
  Scissors,
  Mountain,
  Leaf,
  PencilRuler,
  Flower2,
  ShieldCheck,
  Clock,
  Award,
  HeartHandshake,
} from "lucide-react";
import type {
  Service,
  Project,
  Testimonial,
  Stat,
  Advantage,
  StoryStep,
} from "@/types";

const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const services: Service[] = [
  {
    title: "Návrh záhrad",
    description:
      "Premyslený projekt na mieru — od konceptu cez 3D vizualizáciu až po výber rastlín, ktoré sa vám budú páčiť celé roky.",
    icon: PencilRuler,
    image: U("photo-1416879595882-3373a0480b5b"),
  },
  {
    title: "Realizácia záhrad",
    description:
      "Kompletná premena pozemku na funkčný a krásny priestor. Pracujeme presne podľa projektu a dohodnutého termínu.",
    icon: Sprout,
    image: U("photo-1558904541-efa843a96f01"),
  },
  {
    title: "Zavlažovacie systémy",
    description:
      "Automatické zavlažovanie, ktoré sa postará o trávnik aj záhony bez vašej námahy a šetrí vodu.",
    icon: Droplets,
    image: U("photo-1599629954294-14df9ec8bc4a"),
  },
  {
    title: "Výsadba stromov a kríkov",
    description:
      "Zdravé dreviny z overených škôlok, odborne vysadené tak, aby sa im darilo a rástli do krásy.",
    icon: Trees,
    image: U("photo-1502082553048-f009c37129b9"),
  },
  {
    title: "Kosenie a údržba",
    description:
      "Pravidelná starostlivosť o trávnik, strihanie živých plotov a sezónna údržba celej zelene.",
    icon: Scissors,
    image: U("photo-1592417817098-8fd3d9eb14a5"),
  },
  {
    title: "Terénne úpravy",
    description:
      "Modelácia terénu, oporné múry, chodníky a spevnené plochy — pevný základ každej záhrady.",
    icon: Mountain,
    image: U("photo-1581578731548-c64695cc6952"),
  },
];

export const storySteps: StoryStep[] = [
  {
    step: "01",
    title: "Prázdny pozemok",
    description:
      "Začíname tam, kde iní vidia len hlinu. My vidíme potenciál.",
    image: U("photo-1500382017468-9049fed747ef", 1600),
  },
  {
    step: "02",
    title: "Návrh",
    description:
      "Premieňame vaše predstavy na presný projekt s vizualizáciou každého detailu.",
    image: U("photo-1416879595882-3373a0480b5b", 1600),
  },
  {
    step: "03",
    title: "Realizácia",
    description:
      "Skúsený tím, kvalitný materiál a presnosť do posledného kríka.",
    image: U("photo-1558904541-efa843a96f01", 1600),
  },
  {
    step: "04",
    title: "Hotová záhrada",
    description:
      "Priestor, do ktorého sa budete tešiť každý deň. A my sa oň postaráme aj naďalej.",
    image: U("photo-1523575708161-ad0fc2a9b951", 1600),
  },
];

export const projects: Project[] = [
  { title: "Moderná rodinná záhrada", category: "Realizácia", image: U("photo-1558904541-efa843a96f01"), span: "tall" },
  { title: "Záhrada s jazierkom", category: "Návrh + realizácia", image: U("photo-1523575708161-ad0fc2a9b951"), span: "normal" },
  { title: "Svahovitý pozemok", category: "Terénne úpravy", image: U("photo-1581578731548-c64695cc6952"), span: "wide" },
  { title: "Okrasné záhony", category: "Výsadba", image: U("photo-1466692476868-aef1dfb1e735"), span: "normal" },
  { title: "Trávnik a zavlažovanie", category: "Zavlažovanie", image: U("photo-1599629954294-14df9ec8bc4a"), span: "tall" },
  { title: "Mestská predzáhradka", category: "Realizácia", image: U("photo-1585320806297-9794b3e4eeae"), span: "normal" },
];

export const advantages: Advantage[] = [
  {
    title: "Záruka kvality",
    description: "Na realizáciu aj výsadbu dávame záruku. Ak niečo nefunguje, postaráme sa o to.",
    icon: ShieldCheck,
  },
  {
    title: "Dodržiavame termíny",
    description: "Jasný harmonogram a komunikácia. Viete presne, kedy bude vaša záhrada hotová.",
    icon: Clock,
  },
  {
    title: "Skúsený tím",
    description: "Roky praxe v navrhovaní a realizácii záhrad po celom Banskobystrickom kraji.",
    icon: Award,
  },
  {
    title: "Starostlivosť aj po realizácii",
    description: "Nezmiznememe po odovzdaní. Ponúkame pravidelnú údržbu vašej novej záhrady.",
    icon: HeartHandshake,
  },
];

export const stats: Stat[] = [
  { value: 100, suffix: "+", label: "dokončených realizácií" },
  { value: 5, suffix: "★", label: "priemerné hodnotenie" },
  { value: 100, suffix: "%", label: "spokojnosť klientov" },
  { value: 12, suffix: "", label: "rokov skúseností" },
];

export const testimonials: Testimonial[] = [
  {
    name: "Martina K.",
    location: "Banská Bystrica",
    quote:
      "Z obyčajného svahu spravili záhradu, ktorú nám závidia susedia. Profesionálny prístup od prvého stretnutia.",
    rating: 5,
  },
  {
    name: "Peter H.",
    location: "Zvolen",
    quote:
      "Zavlažovací systém funguje bezchybne, trávnik je ako z časopisu. Termíny dodržali do dňa.",
    rating: 5,
  },
  {
    name: "Jana & Tomáš",
    location: "Sliač",
    quote:
      "Návrh presne podľa našich predstáv a realizácia ešte lepšia. Konečne sa do záhrady tešíme.",
    rating: 5,
  },
  {
    name: "Ľuboš D.",
    location: "Brezno",
    quote:
      "Výsadba stromov aj kríkov sa krásne ujala. Vidno, že to robia ľudia, ktorých to baví.",
    rating: 5,
  },
];

export const advantageImage = U("photo-1530836369250-ef72a3f5cda8");

export const ctaImage = U("photo-1466781783364-36c955e42a7f", 1600);
export const heroImage = U("photo-1558904541-efa843a96f01", 2000);
