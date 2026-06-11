import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Autorise l'accès au serveur de dev depuis le réseau local (téléphone, autre PC).
  // Sans cela, Next.js 16 bloque le chargement des ressources /_next/* (JS client),
  // ce qui empêche l'hydratation et bloque la page sur « Chargement… ».
  allowedDevOrigins: ['192.168.1.106'],
};

export default nextConfig;
