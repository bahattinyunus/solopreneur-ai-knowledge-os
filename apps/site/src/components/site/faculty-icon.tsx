import {
  Atom, Award, BookOpen, Brain, Cpu, Dumbbell, GraduationCap, Landmark, Languages,
  Microscope, Palette, Radio, Scale, Shield, Sprout, Stethoscope, Users, UtensilsCrossed, Wrench,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  muhendislik_fakultesi: Cpu,
  fen_fakultesi: Atom,
  edebiyat_fakultesi: Languages,
  iktisadi_ve_idari_bilimler_fakultesi: Users,
  hukuk_fakultesi: Scale,
  egitim_fakultesi: GraduationCap,
  tip_ve_saglik_bilimleri: Stethoscope,
  mimarlik_fakultesi: Landmark,
  guzel_sanatlar_fakultesi: Palette,
  iletisim_fakultesi: Radio,
  ilahiyat_fakultesi: BookOpen,
  ziraat_fakultesi: Sprout,
  spor_bilimleri_fakultesi: Dumbbell,
  turizm_fakultesi: UtensilsCrossed,
  meslek_yuksekokullari: Wrench,
  savunma_ve_guvenlik_bilimleri: Shield,
  disiplinlerarasi_alanlar: Microscope,
  sertifika_programlari: Award,
  ortak_dersler_ve_yetkinlikler: Brain,
};

export function FacultyIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? BookOpen;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
