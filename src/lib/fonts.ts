import { Unbounded, Inter, JetBrains_Mono, IBM_Plex_Sans_Arabic, Caveat } from "next/font/google";

export const display = Unbounded({ subsets: ["latin"], weight: ["500", "700", "800", "900"], variable: "--font-unbounded" });
export const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-jb" });
export const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic" });
export const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-caveat" });
