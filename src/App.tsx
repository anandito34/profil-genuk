import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Accessibility,
  ArrowRight,
  Baby,
  BarChart3,
  BookOpen,
  Boxes,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  Database,
  Download,
  FileText,
  GraduationCap,
  HeartHandshake,
  LineChart,
  MapPin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  PackageCheck,
  PenTool,
  Salad,
  ScanLine,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  UploadCloud,
  Users,
  Utensils,
  WalletCards,
  WandSparkles,
  X,
  type LucideIcon,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1] as const;

type Accent = "blue" | "green" | "orange" | "violet";

const accents: Record<
  Accent,
  { chip: string; icon: string; glow: string; line: string }
> = {
  blue: {
    chip: "bg-blue-50 text-blue-700 border-blue-100",
    icon: "bg-blue-600 text-white",
    glow: "from-blue-600/25 to-cyan-300/20",
    line: "bg-blue-600",
  },
  green: {
    chip: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: "bg-emerald-600 text-white",
    glow: "from-emerald-500/25 to-lime-300/20",
    line: "bg-emerald-600",
  },
  orange: {
    chip: "bg-orange-50 text-orange-700 border-orange-100",
    icon: "bg-orange-500 text-white",
    glow: "from-orange-500/25 to-amber-300/20",
    line: "bg-orange-500",
  },
  violet: {
    chip: "bg-violet-50 text-violet-700 border-violet-100",
    icon: "bg-violet-600 text-white",
    glow: "from-violet-500/25 to-fuchsia-300/20",
    line: "bg-violet-600",
  },
};

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <FadeIn
      className={`mb-10 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""
        }`}
    >
      <div
        className={`eyebrow mb-4 ${align === "center" ? "justify-center" : ""
          }`}
      >
        <ScanLine size={14} />
        {eyebrow}
      </div>
      <h2 className="text-balance text-3xl font-bold leading-[1.15] tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[42px]">
        {title}
      </h2>
      <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
        {description}
      </p>
    </FadeIn>
  );
}

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "UMKM Lokal", href: "#umkm" },
  { label: "Rumah Inspirasi", href: "#disabilitas" },
  { label: "Cooking Class", href: "#stunting" },
  { label: "Langkah Nyata", href: "#proker" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl"
    >
      <nav
        className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 sm:px-7 lg:px-10"
        aria-label="Navigasi utama"
      >
        <a href="#home" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white">
            <Boxes size={20} />
          </span>
          <span>
            <span className="block text-sm font-extrabold tracking-[-0.02em] text-slate-950 sm:text-base">
              KKN Mengabdi
            </span>
            <span className="hidden text-[10px] font-medium tracking-wide text-slate-500 sm:block">
              Program Pengabdian Masyarakat Kecamatan Genuk
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-blue-700"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-slate-100 bg-white px-5 py-3 lg:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-slate-100 py-3 text-sm font-semibold text-slate-700 last:border-0"
            >
              {link.label}
              <ChevronRight size={16} className="text-slate-400" />
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
  className = "",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  accent: Accent;
  className?: string;
}) {
  return (
    <motion.div
      className={`rounded-xl border border-slate-200 bg-white p-4 ${className}`}
      whileHover={{ y: -2 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className={`grid h-9 w-9 place-items-center rounded-xl ${accents[accent].icon}`}
        >
          <Icon size={17} />
        </span>
        <span className="h-1.5 w-10 rounded-full bg-slate-100">
          <span
            className={`block h-full w-2/3 rounded-full ${accents[accent].line}`}
          />
        </span>
      </div>
      <div className="text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
        {value}
      </div>
      <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
        {label}
      </div>
    </motion.div>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-slate-200 bg-stone-50 pb-16 pt-12 sm:pt-16 lg:min-h-[calc(100vh-69px)] lg:py-20"
    >
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="eyebrow mb-5 border-emerald-200 bg-emerald-50 text-emerald-700"
          >
            📍 Program Pengabdian Kecamatan Genuk
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
            className="text-balance max-w-[760px] break-words text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[56px]"
          >
            Bersama Membangun Potensi Lokal Kecamatan <span className="text-emerald-600">Genuk</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Berangkat dari observasi langsung, kami hadir untuk mendampingi UMKM lokal (Ngeplak Sari), mendukung kemandirian di Rumah Inspirasi Disabilitas, dan bergerak bersama mencegah stunting melalui kelas memasak sehat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#overview"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:scale-105 active:scale-95 transition-all duration-300 hover:bg-emerald-700"
            >
              Jelajahi Program
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#umkm"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-emerald-600 bg-transparent px-6 py-3 text-sm font-bold text-emerald-700 hover:scale-105 active:scale-95 transition-all duration-300 hover:bg-emerald-50"
            >
              <HeartHandshake size={17} />
              Dukung UMKM
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto w-full pt-5 lg:pt-0"
        >
          <div className="grid h-[480px] grid-cols-2 grid-rows-2 gap-3 sm:h-[560px] sm:gap-4 lg:h-[600px]">
            {/* Area 1: UMKM (Largest) */}
            <div className="group relative row-span-2 overflow-hidden rounded-3xl bg-slate-200 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <img
                src="/assets/ngeplakutama.png"
                alt="UMKM Ngeplak Sari"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 p-5 pt-12">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">Produk UMKM</p>
                <p className="mt-1 text-base font-semibold text-white">Ngeplak Sari</p>
              </div>
            </div>

            {/* Area 2: Rumah Inspirasi Disabilitas */}
            <div className="group relative overflow-hidden rounded-3xl bg-slate-200 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <img
                src="/assets/disabilitas.jpeg"
                alt="Kegiatan Rumah Inspirasi Disabilitas"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 p-4 pt-10">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">Inklusi</p>
                <p className="mt-1 text-sm font-semibold text-white">Rumah Inspirasi Disabilitas</p>
              </div>
            </div>

            {/* Area 3: Cooking Class Stunting */}
            <div className="group relative overflow-hidden rounded-3xl bg-slate-200 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <img
                src="/assets/download.jpg"
                alt="Cooking Class Cegah Stunting"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 p-4 pt-10">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300">Kesehatan</p>
                <p className="mt-1 text-sm font-semibold text-white">Cooking Class Cegah Stunting</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function OverviewCard({
  icon: Icon,
  index,
  title,
  description,
  points,
  accent,
}: {
  icon: LucideIcon;
  index: string;
  title: string;
  description: string;
  points: string[];
  accent: Accent;
}) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="panel group relative overflow-hidden rounded-2xl p-6 sm:p-7"
    >
      <div className="mb-7 flex items-center justify-between">
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl ${accents[accent].icon}`}
        >
          <Icon size={22} />
        </span>
        <span className="font-mono text-xs font-bold tracking-widest text-slate-300">
          / {index}
        </span>
      </div>
      <h3 className="text-xl font-extrabold tracking-[-0.03em] text-slate-950">
        {title}
      </h3>
      <p className="mt-3 min-h-[112px] text-sm leading-6 text-slate-600">
        {description}
      </p>
      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
        {points.map((point) => (
          <div
            key={point}
            className="flex items-center gap-3 text-sm font-semibold text-slate-700"
          >
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${accents[accent].chip}`}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            {point}
          </div>
        ))}
      </div>
    </motion.article>
  );
}

function SurveyOverview() {
  const cards = [
    {
      icon: Store,
      title: "UMKM Lokal",
      description:
        "Pendataan diarahkan untuk mengetahui keunikan produk, kapasitas produksi, saluran penjualan, kendala operasional, serta peluang ekspansi UMKM Ngeplak Sari.",
      points: [
        "Profil dan keunikan produk",
        "Kapasitas produksi bulanan",
        "Jangkauan pasar",
        "Kebutuhan digitalisasi",
      ],
      accent: "orange" as const,
    },
    {
      icon: Accessibility,
      title: "Rumah Inspirasi Disabilitas",
      description:
        "Pendataan difokuskan pada jumlah anggota aktif, ragam disabilitas, jenis keterampilan yang dikembangkan, output produk, serta tantangan utama dalam pengadaan alat dan pemasaran.",
      points: [
        "Demografi anggota",
        "Ragam disabilitas",
        "Skill dan output karya",
        "Tantangan pemasaran",
      ],
      accent: "violet" as const,
    },
    {
      icon: Baby,
      title: "Cooking Class Stunting",
      description:
        "Pendataan melihat kolaborasi kegiatan, partisipasi ibu hamil dan ibu dengan balita, serta peluang optimalisasi data pertumbuhan dan menu sehat berbasis digital.",
      points: [
        "Kolaborasi layanan dan komunitas",
        "Target peserta",
        "Partisipasi rutin",
        "Database menu sehat dan data gizi",
      ],
      accent: "green" as const,
    },
  ];

  return (
    <section id="overview" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Overview survey"
          title="Fokus Pendataan Lapangan"
          description="Pendataan dilakukan untuk memahami kebutuhan nyata masyarakat, bukan sekadar menyusun program kerja formal. Setiap data digunakan sebagai dasar perancangan solusi digital yang relevan, terukur, dan berkelanjutan."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {cards.map((card, index) => (
            <FadeIn key={card.title} delay={index * 0.1}>
              <OverviewCard
                {...card}
                index={`0${index + 1}`}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

type DetailItem = {
  label: string;
  value: string;
  icon: LucideIcon;
};

function UMKMProductCard({
  name,
  image,
  placeholder,
  details,
  reverse = false,
  accent,
}: {
  name: string;
  image: string;
  placeholder: string;
  details: DetailItem[];
  reverse?: boolean;
  accent: Accent;
}) {
  return (
    <FadeIn>
      <article className="panel overflow-hidden rounded-2xl">
        <div className="grid items-stretch lg:grid-cols-2">
          <div
            className={`relative min-h-[330px] overflow-hidden lg:min-h-[620px] ${reverse ? "lg:order-2" : ""
              }`}
          >
            <img
              src={image}
              alt={`Visual representatif produk ${name}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
            <div className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-700 backdrop-blur">
              Visual representatif
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-white/70">
                  Placeholder aset
                </div>
                <div className="mt-1 text-lg font-extrabold text-white">
                  {placeholder}
                </div>
              </div>
              <div
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/30 bg-white/20 text-white backdrop-blur"
              >
                <PackageCheck size={22} />
              </div>
            </div>
          </div>

          <div className={`p-6 sm:p-9 lg:p-10 ${reverse ? "lg:order-1" : ""}`}>
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <div
                  className={`mb-3 inline-flex rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.13em] ${accents[accent].chip}`}
                >
                  Profil UMKM
                </div>
                <h3 className="text-3xl font-extrabold tracking-[-0.04em] text-slate-950">
                  {name}
                </h3>
              </div>
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${accents[accent].icon}`}
              >
                <Store size={22} />
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {details.map(({ label, value, icon: Icon }) => (
                <div key={label} className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                    <Icon size={15} className="text-slate-400" />
                    {label}
                  </div>
                  <p className="text-sm leading-6 text-slate-700">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

function DigitalFeatureCard({
  icon: Icon,
  title,
  description,
  accent = "blue",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: Accent;
}) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className="panel relative overflow-hidden rounded-xl p-5"
    >
      <div className="relative flex items-start gap-4">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${accents[accent].icon}`}
        >
          <Icon size={19} />
        </span>
        <div>
          <h4 className="text-sm font-extrabold text-slate-900">{title}</h4>
          <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
        </div>
      </div>
    </motion.article>
  );
}

function UMKMSection() {

  const ngeplakDetails: DetailItem[] = [
    { label: "Nama UMKM", value: "Ngeplak Sari", icon: Store },
    { label: "Jenis Produk", value: "Makanan Tradisional Khas", icon: Boxes },
    {
      label: "Keunikan Produk",
      value:
        "Tampilan warna cerah mencolok dengan tekstur luar yang garing mengkristal namun lembut (juicy) di dalam. Memiliki rasa manis legit paduan kelapa dan gula, serta dikemas secara tradisional menggunakan besek bambu yang ramah lingkungan.",
      icon: Sparkles,
    },
    {
      label: "Kapasitas Produksi",
      value: "Berdasarkan pesanan (rata-rata 50 toples per batch produksi).",
      icon: BarChart3,
    },
    {
      label: "Saluran Penjualan",
      value: "Pemasaran konvensional dari mulut ke mulut (Word of Mouth) dan pemesanan online secara langsung melalui WhatsApp.",
      icon: Smartphone,
    },
    {
      label: "Kendala Operasional",
      value: "Harga bahan baku utama yang fluktuatif, proses produksi manual, produk memiliki masa simpan pendek (mudah basi) dan gampang remuk saat distribusi, serta belum memiliki izin PIRT/BPOM untuk skala ritel.",
      icon: ClipboardList,
    },
    {
      label: "Potensi Ekspansi",
      value: "Inovasi varian rasa dan kemasan modern (compact), perluasan jangkauan promosi digital via TikTok/Reels, integrasi dengan marketplace online, dan pengurusan legalitas untuk menembus pusat oleh-oleh berskala besar.",
      icon: ArrowRight,
    },
  ];

  const features = [
    {
      icon: WandSparkles,
      title: "Rebranding Produk",
      description: "Menyusun identitas visual yang konsisten dan mudah dikenali.",
    },
    {
      icon: PackageCheck,
      title: "Desain Kemasan Baru",
      description: "Meningkatkan daya tarik dan kelengkapan informasi produk.",
    },
    {
      icon: ShoppingBag,
      title: "Katalog Online",
      description: "Menampilkan produk, deskripsi, dan kontak dalam satu tautan.",
    },
    {
      icon: ClipboardCheck,
      title: "Sistem Pre-Order",
      description: "Merapikan alur pesanan dan perencanaan produksi.",
    },
    {
      icon: WalletCards,
      title: "Pencatatan Keuangan",
      description: "Membantu rekap pemasukan dan pengeluaran sederhana.",
    },
    {
      icon: MapPin,
      title: "Google Maps & Media Sosial",
      description: "Menguatkan visibilitas lokasi dan komunikasi pelanggan.",
    },
  ];

  return (
    <section
      id="umkm"
      className="relative overflow-hidden border-y border-slate-200 bg-[#f6f7f8] py-20 sm:py-24"
    >
      <div className="section-shell relative">
        <SectionHeader
          eyebrow="Fokus 01 • Penguatan ekonomi"
          title="UMKM: Ngeplak Sari"
          description="Fokus pada potensi ekspansi, keunikan produk, kapasitas produksi, saluran penjualan, serta kendala operasional."
        />
        <div className="space-y-7">
          <UMKMProductCard
            name="Ngeplak Sari"
            image="/assets/ngeplak.jpeg"
            placeholder="[isi gambar produk Ngeplak Sari]"
            details={ngeplakDetails}
            accent="green"
          />
        </div>

        <FadeIn className="mt-14">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="eyebrow mb-3">
                <MonitorSmartphone size={14} />
                Intervensi digital
              </div>
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                Peluang Digitalisasi UMKM
              </h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500">
              Rekomendasi dipilih setelah kebutuhan prioritas divalidasi
              bersama pemilik UMKM.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 0.06}>
                <DigitalFeatureCard
                  {...feature}
                  accent={index % 2 ? "blue" : "orange"}
                />
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function CreativeWorkshopVisual() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-violet-100 bg-violet-50/50 p-6 shadow-sm sm:p-8">
      <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-xl sm:aspect-[4/3]">
        <img
          src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt="Visual Showcase Karya Kemandirian"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="mt-auto">
        <h3 className="text-xl font-bold text-violet-950">
          Galeri Karya Kemandirian
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Menampilkan berbagai hasil kerajinan tangan yang bernilai seni dan ekonomi, dibuat langsung dengan dedikasi tinggi.
        </p>
      </div>
    </div>
  );
}

function DisabilitySection() {
  const fields: DetailItem[] = [
    {
      label: "Jumlah Anggota Aktif",
      value: "[isi jumlah penyandang disabilitas yang aktif]",
      icon: Users,
    },
    {
      label: "Ragam Disabilitas",
      value:
        "[isi ragam disabilitas fisik, sensorik, intelektual, mental, atau lainnya sesuai hasil survey]",
      icon: Accessibility,
    },
    {
      label: "Fokus Kegiatan",
      value:
        "[isi kegiatan utama: menjahit, kriya kayu, daur ulang, kerajinan tangan, packaging, desain produk, atau lainnya]",
      icon: PenTool,
    },
    {
      label: "Output Produk",
      value: "[isi hasil karya yang diproduksi]",
      icon: PackageCheck,
    },
    {
      label: "Tantangan Utama",
      value:
        "[isi tantangan alat, bahan baku, pendampingan, konsistensi produksi, pemasaran, dokumentasi, atau akses pembeli]",
      icon: ClipboardList,
    },
  ];

  const process = [
    { label: "Pelatihan Skill", icon: BookOpen },
    { label: "Produksi Karya", icon: Boxes },
    { label: "Dokumentasi Produk", icon: Camera },
    { label: "Showcase Digital", icon: MonitorSmartphone },
    { label: "Penjualan / Kolaborasi", icon: HeartHandshake },
  ];

  const recommendations = [
    "Galeri produk karya disabilitas",
    "Profil singkat pembuat karya",
    "Katalog digital",
    "Tombol pemesanan via WhatsApp",
    "Dokumentasi kegiatan",
    "Dashboard sederhana untuk update produk",
  ];

  return (
    <section id="disabilitas" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Fokus 02 • Inklusi"
          title="Rumah Inspirasi untuk Disabilitas"
          description="Program inklusif yang berfokus pada pemberdayaan keterampilan, peningkatan akses pasar, dan keberlanjutan kegiatan."
        />

        <div className="panel grid gap-6 rounded-2xl p-5 sm:p-7 lg:grid-cols-[1.1fr_.9fr]">
          <FadeIn className="rounded-xl bg-slate-50 p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-600 text-white">
                <ClipboardList size={20} />
              </span>
              <div>
                <h3 className="font-extrabold text-slate-950">
                  Ringkasan Data Lapangan
                </h3>
                <p className="text-xs text-slate-500">
                  Diisi sesuai hasil observasi dan wawancara.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {fields.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-violet-700">
                    <Icon size={14} />
                    {label}
                  </div>
                  <p className="text-sm leading-6 text-slate-600">{value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <CreativeWorkshopVisual />
          </FadeIn>
        </div>

        <FadeIn className="mt-10">
          <div className="mb-6">
            <div className="eyebrow mb-3">
              <ArrowRight size={14} />
              Alur keberlanjutan
            </div>
            <h3 className="text-2xl font-extrabold tracking-[-0.03em]">
              Dari pelatihan menuju akses pasar
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-5">
            {process.map(({ label, icon: Icon }, index) => (
              <motion.div
                key={label}
                whileHover={{ y: -2 }}
                className="panel relative rounded-xl p-4"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-300">
                    0{index + 1}
                  </span>
                </div>
                <div className="text-sm font-extrabold leading-5 text-slate-800">
                  {label}
                </div>
                {index < process.length - 1 && (
                  <ChevronRight
                    size={16}
                    className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-violet-400 md:block"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-violet-50 p-6 text-slate-950 sm:p-9">
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
              <div>
                <span className="inline-flex items-center gap-2 border-l-2 border-violet-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-violet-700">
                  <Sparkles size={13} />
                  Rekomendasi Proker Digital
                </span>
                <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                  Showcase Digital Rumah Inspirasi
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
                  Membuat platform showcase digital khusus untuk menampilkan
                  produk-produk karya anggota rumah inspirasi. Website dapat
                  memuat foto produk, cerita pembuat, katalog karya, kontak
                  pemesanan, dan dokumentasi kegiatan agar jangkauan pembeli
                  lebih luas serta program memiliki nilai keberlanjutan.
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {recommendations.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-lg border border-violet-200 bg-white p-3 text-xs font-semibold leading-5"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-violet-600"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function InfoDataCard({
  icon: Icon,
  title,
  items,
  accent,
}: {
  icon: LucideIcon;
  title: string;
  items: { label: string; value: string }[];
  accent: Accent;
}) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="panel h-full rounded-xl p-6"
    >
      <div className="mb-6 flex items-center gap-3">
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl ${accents[accent].icon}`}
        >
          <Icon size={20} />
        </span>
        <h3 className="text-lg font-extrabold text-slate-950">{title}</h3>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
              {item.label}
            </div>
            <p className="text-sm leading-6 text-slate-700">{item.value}</p>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

function StuntingSection() {
  const metrics = [
    { value: "25+", label: "Ibu & Balita Teredukasi", icon: Baby },
    { value: "3", label: "Menu MPASI Didemokan", icon: BookOpen },
    { value: "100%", label: "Dukungan Kader Posyandu", icon: HeartHandshake },
    { value: "1", label: "Purwarupa Sistem Informasi Gizi", icon: Database },
  ];

  const recipes = [
    {
      title: "Bubur Kacang Hijau Padat Gizi",
      label: "Tinggi Protein Nabati",
      description: "Berbahan dasar kacang hijau kupas, santan secukupnya, dan daun pandan. Kaya akan zat besi dan folat untuk mendukung perkembangan kognitif balita.",
      footer: "Sumber: Buku Kesehatan Ibu dan Anak (KIA), Kemenkes RI",
      icon: Utensils,
    },
    {
      title: "Sup Makaroni Telur Puyuh & Sayur",
      label: "Lengkap Gizi (Protein Hewani)",
      description: "Mengandalkan telur puyuh sebagai sumber protein hewani pencegah stunting, dipadu kaldu asli, makaroni, dan wortel dengan tekstur lembut yang mudah dicerna.",
      footer: "Sumber: Pedoman Gizi Seimbang (Isi Piringku), Kemenkes RI",
      icon: Salad,
    },
    {
      title: "Nugget Tempe Daun Kelor",
      label: "Alternatif Sehat Ekonomis",
      description: "Inovasi tempe dan daun kelor (superfood lokal) yang tinggi kalsium. Diolah menjadi nugget kukus lalu digoreng, sangat disukai anak-anak sebagai camilan atau lauk.",
      footer: "Sumber: Panduan Dapur Sehat Atasi Stunting (DASHAT), BKKBN",
      icon: PackageCheck,
    },
  ];

  return (
    <section
      id="stunting"
      className="relative overflow-hidden border-y border-slate-200 bg-[#f3f7f2] py-20 text-slate-950 sm:py-24"
    >
      <div className="section-shell relative">
        {/* Infografis Capaian Program */}
        <div className="mb-20">
          <SectionHeader
            eyebrow="Infografis Capaian Program"
            title="Dampak Program di Lapangan"
            description="Rekapitulasi intervensi edukasi gizi dan digitalisasi bersama kader Posyandu."
            align="center"
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {metrics.map((metric, index) => (
              <FadeIn key={metric.label} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <metric.icon size={24} />
                  </span>
                  <h4 className="text-3xl font-extrabold tracking-tight text-emerald-700 sm:text-4xl">
                    {metric.value}
                  </h4>
                  <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-600 sm:text-sm">
                    {metric.label}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Katalog Menu Cegah Stunting */}
        <div>
          <SectionHeader
            eyebrow="Katalog Menu Cegah Stunting"
            title="Katalog Menu Praktik Cooking Class"
            description="Tiga menu padat gizi berbahan lokal yang didemokan langsung, dirujuk dari panduan resmi kesehatan nasional."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {recipes.map((recipe, index) => (
              <FadeIn key={recipe.title} delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -5 }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="flex h-40 shrink-0 items-center justify-center bg-emerald-50 text-emerald-200 transition-colors group-hover:bg-emerald-100 group-hover:text-emerald-300">
                    <recipe.icon size={64} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 inline-flex self-start rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      {recipe.label}
                    </div>
                    <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900">
                      {recipe.title}
                    </h3>
                    <p className="mb-6 text-sm leading-relaxed text-slate-600">
                      {recipe.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <p className="text-[11px] italic leading-relaxed text-slate-500">
                        {recipe.footer}
                      </p>
                    </div>
                  </div>
                </motion.article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LandasanTeoriSection() {
  const cards = [
    {
      icon: GraduationCap,
      title: "Efektivitas Edukasi 1000 HPK",
      description:
        "Berdasarkan studi di Kabupaten Sukoharjo, penyuluhan gizi secara langsung terbukti signifikan meningkatkan pemahaman ibu terkait 1000 Hari Pertama Kehidupan. Evaluasi pemahaman mencatat peningkatan drastis dari skor awal 58,37 menjadi 74,05 setelah edukasi diberikan.",
    },
    {
      icon: Smartphone,
      title: "Urgensi Digitalisasi Posyandu",
      description:
        "Studi kasus di Boyolali menunjukkan bahwa peralihan sistem pencatatan posyandu dari manual ke aplikasi digital sangat krusial. Hasil evaluasi membuktikan 83,33% kader sangat setuju bahwa sistem digital mempermudah efisiensi administrasi pendataan balita.",
    },
    {
      icon: LineChart,
      title: "Visualisasi Data Gizi",
      description:
        "Penelitian di Puskesmas wilayah Sragen memvalidasi bahwa sistem informasi gizi berbasis web membuat alur pemantauan status gizi (seperti grafik BB/U dan TB/U) menjadi lebih cepat, akurat, dan sangat membantu pelaporan evaluasi kesehatan bulanan.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 text-slate-950 sm:py-24">
      <div className="section-shell relative">
        <FadeIn className="mb-12 text-center">
          <h2 className="text-balance text-3xl font-bold leading-[1.15] tracking-[-0.035em] sm:text-4xl lg:text-[42px]">
            Landasan Teori & Validasi Akademik
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Inisiatif kami didukung oleh temuan riset terbaru dari berbagai wilayah di Jawa Tengah.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <FadeIn
              key={card.title}
              delay={index * 0.15}
              className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-6 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                <card.icon size={24} />
              </div>
              <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900">
                {card.title}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-slate-600">
                {card.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramCard({
  icon: Icon,
  title,
  target,
  description,
  features,
  accent,
  index,
}: {
  icon: LucideIcon;
  title: string;
  target: string;
  description: string;
  features: string[];
  accent: Accent;
  index: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="panel group relative h-full overflow-hidden rounded-2xl p-6"
    >
      <div className="relative">
        <div className="flex items-center justify-between">
          <span
            className={`grid h-11 w-11 place-items-center rounded-xl ${accents[accent].icon}`}
          >
            <Icon size={22} />
          </span>
          <span className="font-mono text-xs font-bold tracking-widest text-slate-300">
            {index}
          </span>
        </div>
        <h3 className="mt-8 text-xl font-extrabold leading-tight tracking-[-0.03em] text-slate-950">
          {title}
        </h3>
        <div
          className={`mt-3 inline-flex rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] ${accents[accent].chip}`}
        >
          {target}
        </div>
        <p className="mt-5 min-h-[120px] text-sm leading-6 text-slate-600">
          {description}
        </p>
        <div className="mt-6 grid gap-2 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 text-xs font-semibold text-slate-700"
            >
              <Check size={13} strokeWidth={3} className="text-blue-600" />
              {feature}
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function InisiatifBersama() {
  const initiatives = [
    {
      icon: Store,
      title: "UMKM Berdaya Digital",
      description: "Pendampingan Re-branding & Pembuatan Katalog Digital untuk UMKM Ngeplak Sari.",
      accent: "orange" as const,
    },
    {
      icon: Accessibility,
      title: "Kemandirian Disabilitas",
      description: "Pembuatan Galeri Karya Digital untuk memperluas jangkauan pembeli produk kemandirian warga.",
      accent: "violet" as const,
    },
    {
      icon: Baby,
      title: "Keluarga Sehat Bebas Stunting",
      description: "Digitalisasi Modul Resep Sehat dari Cooking Class untuk mempermudah ibu-ibu memantau gizi balita.",
      accent: "green" as const,
    },
  ];

  return (
    <section id="proker" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Inisiatif Bersama"
          title="Langkah Nyata Kami"
          description="Tiga inisiatif utama yang kami jalankan bersama warga untuk membawa perubahan positif."
          align="center"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {initiatives.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.1} className="h-full">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white p-8 shadow-soft border border-slate-100"
              >
                <div className={`mb-6 grid h-14 w-14 place-items-center rounded-2xl ${accents[item.accent].icon}`}>
                  <item.icon size={26} />
                </div>
                <h3 className="mb-4 text-xl font-extrabold tracking-[-0.03em] text-slate-900">
                  {item.title}
                </h3>
                <p className="mb-8 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <a
                  href="#proker"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-600 px-5 py-2.5 text-sm font-bold text-emerald-700 hover:scale-105 active:scale-95 transition-all duration-300 hover:bg-emerald-50"
                >
                  Baca Selengkapnya
                  <ArrowRight size={16} />
                </a>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

type FormCategory = "UMKM" | "Disabilitas" | "Stunting";

const formFields: Record<FormCategory, string[]> = {
  UMKM: [
    "Nama UMKM",
    "Nama pemilik",
    "Jenis produk",
    "Keunikan produk",
    "Kapasitas produksi per bulan",
    "Saluran penjualan",
    "Kendala operasional",
    "Kebutuhan digitalisasi",
    "Upload foto produk",
  ],
  Disabilitas: [
    "Nama rumah inspirasi",
    "Jumlah anggota aktif",
    "Ragam disabilitas",
    "Kegiatan utama",
    "Skill yang diajarkan",
    "Output produk",
    "Tantangan alat",
    "Tantangan pemasaran",
    "Kebutuhan platform digital",
  ],
  Stunting: [
    "Nama kegiatan",
    "Mitra kegiatan",
    "Target peserta",
    "Jumlah peserta rutin",
    "Frekuensi kegiatan",
    "Menu yang diajarkan",
    "Data pertumbuhan balita",
    "Kebutuhan sistem rekap data",
    "Dokumentasi kegiatan",
  ],
};

const formIcons: Record<FormCategory, LucideIcon> = {
  UMKM: Store,
  Disabilitas: Accessibility,
  Stunting: Baby,
};

function FormPreviewTabs() {
  const [active, setActive] = useState<FormCategory>("UMKM");
  const fields = formFields[active];
  const ActiveIcon = formIcons[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
            <ClipboardList size={19} />
          </span>
          <div>
            <div className="text-sm font-extrabold">Survey Input Console</div>
            <div className="text-[11px] text-slate-500">
              Draft formulir pendataan lapangan
            </div>
          </div>
        </div>
        <div className="flex rounded-xl border border-slate-200 bg-white p-1">
          {(Object.keys(formFields) as FormCategory[]).map((tab) => {
            const Icon = formIcons[tab];
            return (
              <button
                type="button"
                key={tab}
                onClick={() => setActive(tab)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition sm:flex-none ${active === tab
                  ? "bg-slate-950 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-100"
                  }`}
              >
                <Icon size={14} />
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px]">
        <motion.div
          key={active}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="p-5 sm:p-7"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-blue-700">
                Formulir {active}
              </span>
              <h3 className="mt-1 text-lg font-extrabold">
                Identitas & Data Temuan
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-amber-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              Draft survey
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field, index) => {
              const isLong =
                field.includes("Keunikan") ||
                field.includes("Kendala") ||
                field.includes("Tantangan") ||
                field.includes("Kebutuhan") ||
                field.includes("Ragam") ||
                field.includes("Data pertumbuhan");
              const isUpload =
                field.includes("Upload") || field.includes("Dokumentasi");

              return (
                <div
                  key={field}
                  className={
                    isLong || isUpload || index === fields.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }
                >
                  <label className="field-label">{field}</label>
                  {isUpload ? (
                    <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
                      <UploadCloud size={22} className="text-blue-600" />
                      <div className="mt-2 text-xs font-bold text-slate-700">
                        Pilih berkas dokumentasi
                      </div>
                      <div className="mt-1 text-[10px] text-slate-400">
                        JPG, PNG, atau PDF
                      </div>
                    </div>
                  ) : isLong ? (
                    <textarea
                      aria-label={field}
                      className="field-control min-h-24 resize-none"
                      placeholder={`[isi ${field.toLowerCase()}]`}
                      readOnly
                    />
                  ) : (
                    <input
                      aria-label={field}
                      className="field-control"
                      placeholder={`[isi ${field.toLowerCase()}]`}
                      readOnly
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        <aside className="border-t border-slate-200 bg-slate-950 p-5 text-white sm:p-7 lg:border-l lg:border-t-0">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600">
              <ActiveIcon size={19} />
            </span>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Preview tabel
              </div>
              <div className="text-sm font-extrabold">Ringkasan {active}</div>
            </div>
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid grid-cols-[1fr_80px] bg-white/10 px-3 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
              <span>Kolom Data</span>
              <span>Status</span>
            </div>
            {fields.slice(0, 6).map((field, index) => (
              <div
                key={field}
                className="grid grid-cols-[1fr_80px] items-center border-t border-white/10 px-3 py-3 text-[11px]"
              >
                <span className="truncate pr-2 text-slate-300">{field}</span>
                <span
                  className={`rounded-full px-2 py-1 text-center text-[8px] font-bold uppercase tracking-wider ${index < 2
                    ? "bg-blue-500/20 text-blue-300"
                    : "bg-slate-800 text-slate-500"
                    }`}
                >
                  {index < 2 ? "Terpetakan" : "Menunggu"}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white"
          >
            <Database size={15} />
            Simpan Draft Data
          </button>
        </aside>
      </div>
    </div>
  );
}

function TemuanLapangan() {
  const stories = [
    {
      title: "Membangkitkan Potensi UMKM Ngeplak Sari",
      category: "UMKM Lokal",
      description: "Berinteraksi langsung dengan para pelaku UMKM menyadarkan kami akan besarnya potensi produk lokal. Kendala utama bukan pada kualitas, melainkan pada kemasan dan jangkauan pasar yang masih terbatas pada lingkungan sekitar.",
      icon: Store,
      imageBg: "bg-orange-100 text-orange-400 border-orange-200",
      bgClass: "bg-white",
      image: "/assets/ngeplakbawah.png",
    },
    {
      title: "Ruang Berkarya Tanpa Batas",
      category: "Inklusi Disabilitas",
      description: "Di Rumah Inspirasi, kami melihat semangat pantang menyerah. Mereka menghasilkan karya-karya luar biasa yang layak mendapat apresiasi lebih luas. Sayangnya, akses untuk memamerkan dan memasarkan hasil karya ini ke publik masih sangat minim.",
      icon: Accessibility,
      imageBg: "bg-violet-100 text-violet-400 border-violet-200",
      bgClass: "bg-slate-50",
      reverse: true,
      image: "/assets/disabilitasbawah.png",
    },
    {
      title: "Resep Sehat untuk Tumbuh Kembang",
      category: "Pencegahan Stunting",
      description: "Melalui kelas memasak bersama ibu-ibu warga, kami menemukan antusiasme yang tinggi untuk belajar menyajikan menu bergizi. Edukasi nutrisi yang dikemas dalam kegiatan praktis seperti ini sangat efektif, namun resep-resep tersebut perlu didokumentasikan agar mudah diakses kembali.",
      icon: Baby,
      imageBg: "bg-green-100 text-green-400 border-green-200",
      bgClass: "bg-white",
      image: "/assets/cooking class.jpg",
    },
  ];

  return (
    <section id="survey" className="border-y border-slate-200">
      <div className="bg-white py-16 text-center sm:py-20">
        <div className="section-shell">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-600">
            <ClipboardList size={16} />
            Hasil Temuan Lapangan
          </div>
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-[42px]">
            Mendengar Langsung dari Warga
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Kondisi nyata yang kami temui di Kecamatan Genuk sebagai landasan pergerakan kami.
          </p>
        </div>
      </div>

      <div className="flex flex-col">
        {stories.map((story) => (
          <div key={story.title} className={`${story.bgClass} py-16 sm:py-20`}>
            <div className="section-shell">
              <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
                <FadeIn className={`relative aspect-square overflow-hidden rounded-3xl sm:aspect-[4/3] ${story.reverse ? 'lg:order-2' : ''}`}>
                  {story.image ? (
                    <img
                      src={story.image}
                      alt={story.title}
                      className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className={`absolute inset-0 flex flex-col items-center justify-center border-2 border-dashed ${story.imageBg}`}>
                      <story.icon size={64} className="mb-4 opacity-50" />
                      <span className="text-sm font-semibold opacity-70 px-6 text-center mt-3">Foto Nyata Lapangan: {story.category}</span>
                    </div>
                  )}
                </FadeIn>
                <FadeIn className={`flex flex-col justify-center ${story.reverse ? 'lg:order-1' : ''}`}>
                  <div className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500">
                    <story.icon size={18} />
                    {story.category}
                  </div>
                  <h3 className="mb-6 text-2xl font-extrabold tracking-[-0.02em] text-slate-900 sm:text-3xl">
                    {story.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                    {story.description}
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function OutputCard({
  icon: Icon,
  title,
  description,
  accent,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: Accent;
}) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="panel relative overflow-hidden rounded-xl p-5"
    >
      <span
        className={`absolute right-5 top-5 h-2.5 w-2.5 rounded-full ${accents[accent].line}`}
      />
      <div
        className={`mb-7 grid h-11 w-11 place-items-center rounded-xl ${accents[accent].icon}`}
      >
        <Icon size={19} />
      </div>
      <h3 className="text-base font-extrabold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </motion.article>
  );
}

function ExpectedOutput() {
  const outputs = [
    {
      icon: Database,
      title: "Database Potensi Lokal",
      description:
        "Data UMKM, rumah inspirasi, dan kegiatan stunting tersusun dalam format digital.",
      accent: "blue" as const,
    },
    {
      icon: Store,
      title: "Katalog UMKM",
      description:
        "Produk Ngeplak Sari memiliki tampilan digital yang lebih rapi dan mudah dibagikan.",
      accent: "orange" as const,
    },
    {
      icon: Accessibility,
      title: "Platform Showcase Inklusif",
      description:
        "Hasil karya rumah inspirasi disabilitas dapat ditampilkan kepada calon pembeli dan mitra.",
      accent: "violet" as const,
    },
    {
      icon: Baby,
      title: "Rekap Data Gizi",
      description:
        "Kader memiliki sistem sederhana untuk mencatat data pertumbuhan dan menu sehat.",
      accent: "green" as const,
    },
    {
      icon: FileText,
      title: "Dokumentasi Proker",
      description:
        "Setiap kegiatan memiliki dokumentasi yang siap digunakan untuk laporan KKN.",
      accent: "blue" as const,
    },
    {
      icon: Sparkles,
      title: "Keberlanjutan Program",
      description:
        "Website dapat terus diperbarui oleh pengelola setelah kegiatan KKN selesai.",
      accent: "orange" as const,
    },
  ];

  return (
    <section className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Indikator hasil"
          title="Output yang Diharapkan"
          description="Luaran diarahkan pada aset digital yang praktis, terdokumentasi, serta dapat dilanjutkan oleh mitra di wilayah dampingan."
          align="center"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {outputs.map((output, index) => (
            <FadeIn key={output.title} delay={index * 0.07}>
              <OutputCard {...output} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 pb-8 pt-16 text-white">
      <div className="section-shell">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1fr_.7fr_.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600">
                <Boxes size={20} />
              </span>
              <div>
                <h2 className="font-extrabold">KKN Digital Program</h2>
                <p className="text-[10px] tracking-wide text-slate-500">
                  Community Empowerment &amp; Data Mapping
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Website ini menjadi media dokumentasi, pemetaan potensi, dan
              rancangan digitalisasi berbasis kebutuhan masyarakat.
            </p>
          </div>

          <div>
            <div className="mb-5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Akses cepat
            </div>
            <div className="grid gap-3">
              {[
                ["Survey UMKM", "#umkm"],
                ["Rumah Inspirasi", "#disabilitas"],
                ["Cooking Class", "#stunting"],
                ["Proker Digital", "#proker"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:translate-x-1 hover:text-white"
                >
                  <ChevronRight size={14} className="text-blue-500" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
            <div className="mb-5 flex items-center gap-2 text-sm font-extrabold">
              <MessageCircle size={17} className="text-lime-300" />
              Kontak Program
            </div>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-slate-600" />
                Lokasi: [isi lokasi program]
              </div>
              <div className="flex items-center gap-3">
                <Users size={15} className="text-slate-600" />
                Tim: KKN [isi nama kelompok]
              </div>
              <div className="flex items-center gap-3">
                <Smartphone size={15} className="text-slate-600" />
                Kontak: [isi kontak tim]
              </div>
              <div className="flex items-center gap-3">
                <Clock3 size={15} className="text-slate-600" />
                Tahun: [isi tahun]
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-7 text-[11px] text-slate-600 sm:flex-row">
          <span>© [isi tahun] KKN Digital Program.</span>
          <span>Disusun untuk wilayah pelaksanaan KKN dan masyarakat sasaran.</span>
        </div>
      </div>
    </footer>
  );
}

const beritaData = [
  {
    id: 1,
    date: "1 Juli 2026",
    title: "Pelaksanaan Program Cooking Class Bersama Kader Posyandu",
    excerpt: "Kegiatan memasak menu bergizi bersama ibu-ibu warga berjalan lancar. Antusiasme tinggi terlihat dari partisipasi warga dalam mengikuti panduan kesehatan.",
    imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745a872f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    date: "2 Juli 2026",
    title: "Sosialisasi Digitalisasi dan Re-branding UMKM Ngeplak Sari",
    excerpt: "Tim KKN mulai melakukan sosialisasi untuk meningkatkan visibilitas produk lokal Ngeplak Sari melalui pembuatan katalog digital yang lebih modern.",
    imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    date: "4 Juli 2026",
    title: "Kunjungan dan Pendataan Karya di Rumah Inspirasi",
    excerpt: "Melakukan pendataan karya dan merancang galeri digital bersama rekan-rekan disabilitas di Rumah Inspirasi untuk memperluas jangkauan pasar.",
    imageUrl: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

function BeritaSection() {
  return (
    <section id="berita" className="bg-white border-t border-slate-200 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Berita & Pengumuman"
          title="Kabar Terbaru Program"
          description="Ikuti perkembangan terbaru dari setiap kegiatan dan inisiatif yang kami jalankan bersama warga."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {beritaData.map((berita, index) => (
            <FadeIn key={berita.id} delay={index * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img
                    src={berita.imageUrl}
                    alt={berita.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {berita.date}
                  </div>
                  <h3 className="mb-3 text-lg font-extrabold leading-snug tracking-tight text-slate-900">
                    {berita.title}
                  </h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600">
                    {berita.excerpt}
                  </p>
                  <a
                    href={`#berita-${berita.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 transition-colors hover:text-emerald-700"
                  >
                    Baca Selengkapnya
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main>
        <HeroSection />
        <SurveyOverview />
        <UMKMSection />
        <DisabilitySection />
        <StuntingSection />
        <LandasanTeoriSection />
        <TemuanLapangan />
        <InisiatifBersama />
        <ExpectedOutput />
        <BeritaSection />
      </main>
      <Footer />
    </div>
  );
}
