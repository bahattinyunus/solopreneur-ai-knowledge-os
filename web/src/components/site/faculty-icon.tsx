import {
  Archive, Atom, Award, BookOpen, Brain, Cpu, Dumbbell, Eye, GraduationCap, Landmark, Languages,
  Microscope, Palette, Radio, Scale, Shield, Sprout, Stethoscope, Users, UtensilsCrossed, Wrench,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  askeri_bilimler_ve_savunma_teknolojileri: Shield,
  edebiyat_ve_diller: Languages,
  epistemik: Eye,
  genel: Archive,
  guzel_sanatlar: Palette,
  hukuk_bilimi: Scale,
  ilahiyat_ve_din: BookOpen,
  iletisim: Radio,
  kariyer_ve_sertifikasyonlar: Award,
  meta_muhendislik: Cpu,
  meta_yetkinlikler_ve_gelisim: Brain,
  mimarlik_ve_tasarim: Landmark,
  ogretmenlik: GraduationCap,
  on_lisans_programlari: Wrench,
  ozel_arastirma_alanlari: Microscope,
  saglik: Stethoscope,
  sosyal_ve_beseri_bilimler: Users,
  spor_bilimleri: Dumbbell,
  tarim_ve_ziraat_bilimleri: Sprout,
  temel_bilimler: Atom,
  turizm_ve_gastronomi: UtensilsCrossed,
};

export function FacultyIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? BookOpen;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
