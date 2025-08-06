import { BotMessageSquare } from "lucide-react";
import { BatteryCharging } from "lucide-react";
import { Fingerprint } from "lucide-react";
import { ShieldHalf } from "lucide-react";
import { PlugZap } from "lucide-react";
import { GlobeLock } from "lucide-react";

import user1 from "../assets/profile-pictures/user1.jpg";
import user2 from "../assets/profile-pictures/user2.jpg";
import user3 from "../assets/profile-pictures/user3.jpg";
import user4 from "../assets/profile-pictures/user4.jpg";
import user5 from "../assets/profile-pictures/user5.jpg";
import user6 from "../assets/profile-pictures/user6.jpg";

export const navItems = [
  { label: "Características", href: "#" },
  { label: "Flujo de Trabajo", href: "#" },
  { label: "Precios", href: "#" },
  { label: "Opiniones", href: "#" },
];

export const testimonials = [
  {
    user: "John Doe",
    company: "Stellar Solutions",
    image: user1,
    text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
  },
  {
    user: "Jane Smith",
    company: "Blue Horizon Technologies",
    image: user2,
    text: "I couldn't be happier with the outcome of our project. The team's creativity and problem-solving skills were instrumental in bringing our vision to life",
  },
  {
    user: "David Johnson",
    company: "Quantum Innovations",
    image: user3,
    text: "Working with this company was a pleasure. Their attention to detail and commitment to excellence are commendable. I would highly recommend them to anyone looking for top-notch service.",
  },
  {
    user: "Ronee Brown",
    company: "Fusion Dynamics",
    image: user4,
    text: "Working with the team at XYZ Company was a game-changer for our project. Their attention to detail and innovative solutions helped us achieve our goals faster than we thought possible. We are grateful for their expertise and professionalism!",
  },
  {
    user: "Michael Wilson",
    company: "Visionary Creations",
    image: user5,
    text: "I am amazed by the level of professionalism and dedication shown by the team. They were able to exceed our expectations and deliver outstanding results.",
  },
  {
    user: "Emily Davis",
    company: "Synergy Systems",
    image: user6,
    text: "The team went above and beyond to ensure our project was a success. Their expertise and dedication are unmatched. I look forward to working with them again in the future.",
  },
];

export const features = [
  {
    icon: <BotMessageSquare />,
    text: "Interfaz 'Drag-and-Drop'",
    description:
      "Diseña y organiza fácilmente tus entornos de realidad virtual con una interfaz de arrastrar y soltar fácil de usar.",
  },
  {
    icon: <Fingerprint />,
    text: "Compatibilidad Multi-Plataforma",
    description:
      "Construye sin problemas aplicaciones VR en multiples plataformas, incluyendo celulares, Computadoras y cascos de VR.",
  },
  {
    icon: <ShieldHalf />,
    text: "Plantillas integradas",
    description:
      "Impulsa tus proyectos VR con una variedad de plantillas integradas para diferentes tipos de aplicaciones y entornos.",
  },
  {
    icon: <BatteryCharging />,
    text: "Vista en Tiempo Real",
    description:
      "Visualiza tus aplicaciones VR en tiempo real y realiza cambios, agrega nuevas interaccion o haz algunos ajustes.",

  },
  {
    icon: <PlugZap />,
    text: "Herramientas de colaboración",
    description:
      "Trabaje junto con su equipo en tiempo real em proyecto VR, lo que permite una colaboracion fluida y lluvias de ideas.",
  },
  {
    icon: <GlobeLock />,
    text: "Panel de Análisis",
    description:
      "Obtenga informacion sobre las interacciones y el comportamiento de los usuarios dentro de sus aplicaciones VR con un panel de análisis integrado.",
  },
];

export const checklistItems = [
  {
    title: "Code merge made easy",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
  {
    title: "Review code without worry",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
  {
    title: "Asistente AI para evitar contratiempos",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
  {
    title: "Share work in minutes",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
];

export const pricingOptions = [
  {
    title: "Gratis",
    price: "$0",
    features: [
      "Compartir proyectos privados",
      "5 Gb Espacio",
      "Analisis Web",
      "Modo Privado",
    ],
  },
  {
    title: "Pro",
    price: "$10",
    features: [
      "Compartir proyectos privados",
      "10 Gb Espacio",
      "Analisis Web (Avanzado)",
      "Modo Privado",
    ],
  },
  {
    title: "Empresas",
    price: "$200",
    features: [
      "Compartir proyectos privados",
      "Espacio Ilimitado",
      "Red de alto rendimiento",
      "Modo Privado",
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Inicia Ahora" },
  { href: "#", text: "Documentacion" },
  { href: "#", text: "Tutoriales" },
  { href: "#", text: "Referencia API" },
  { href: "#", text: "Foros de la comunidad" },
];

export const platformLinks = [
  { href: "#", text: "Caracteristicas" },
  { href: "#", text: "Dispositivos compatibles" },
  { href: "#", text: "Requisitos del sistema" },
  { href: "#", text: "Descargas" },
  { href: "#", text: "Notas de versiones" },
];

export const communityLinks = [
  { href: "#", text: "Eventos" },
  { href: "#", text: "Meetups" },
  { href: "#", text: "Conferencias" },
  { href: "#", text: "Hackathons" },
  { href: "#", text: "Trabajos" },
];
