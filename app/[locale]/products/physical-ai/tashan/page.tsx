import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import DistributorCertificate from "@/components/ui/DistributorCertificate";
import TashanLogo from "@/components/ui/TashanLogo";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const isKo = locale === "ko";
  return {
    title: isKo ? "Tashan 촉각 센서" : "Tashan Tactile Sensor",
    description: isKo
      ? "타싼(Tashan) 정전용량식(Capacitive) 촉각 센서. 접촉과 근접 정보를 감지하며, 모델별 사양과 제조사 매뉴얼을 제공합니다."
      : "Tashan capacitive tactile sensors for contact and proximity sensing. Explore model-specific specifications and manufacturer manuals.",
  };
}

export default async function TashanPage({ params }: PageProps) {
  const { locale } = await params;
  const isKo = locale === "ko";

  return (
    <div className="pt-16 min-h-screen bg-white">

      {/* Hero */}
      <section className="py-24 bg-gray-950 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(225,37,27,0.15) 0%, transparent 55%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <TashanLogo />
            <span className="inline-block text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
              Physical AI · Tactile Sensing
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-3 tracking-tight">
              Tashan Sensor
            </h1>
            <p className="text-sm text-[#E1251B] font-semibold mb-5">
              {isKo ? "힘을 느끼는 로봇의 감각" : "The Sense of Touch for Robots"}
            </p>
            <p className="text-lg text-white/60 max-w-xl leading-relaxed mb-8">
              {isKo
                ? "Tashan은 정전용량식(Capacitive) 촉각 센서입니다. 정전용량의 변화를 이용해 접촉·근접 정보를 감지하며, 로봇의 파지와 조작에 필요한 데이터를 제공합니다. 감지 항목과 성능은 모델별 사양을 확인해 주세요."
                : "Tashan tactile sensors use capacitive sensing to detect contact and proximity, providing data for robotic grasping and manipulation. Available measurements and performance depend on the model."}
            </p>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              {isKo
                ? "TS-F-A2는 내부 카메라로 변형을 촬영하는 광학식이 아닌 정전용량 감지 방식입니다. "
                : "The TS-F-A2 measures capacitance rather than imaging deformation with an internal camera. "}
              <a href="/downloads/tashan/manuals/Tashan-TS-F-A2-Manual.pdf#page=3"
                target="_blank" rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white">
                {isKo ? "제조사 매뉴얼 2.1·2.2절 확인 ↗" : "See manufacturer manual, sections 2.1–2.2 ↗"}
              </a>
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://form.naver.com/response/WxUcn3MgR1ouvktOE4JwYA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-white text-gray-900 font-semibold rounded-full text-sm hover:bg-gray-100 transition-colors">
                {isKo ? "협업 문의하기" : "Contact Us"}
              </a>
              <Link href={`/products/physical-ai`}
                className="inline-flex items-center px-6 py-3 border border-white/20 text-white/80 font-semibold rounded-full text-sm hover:border-white/50 hover:text-white transition-colors">
                {isKo ? "Physical AI 전체 보기" : "All Physical AI"}
              </Link>
            </div>
          </div>
          <div className="relative h-72 md:h-[400px]">
            <Image
              src="/products/sensors/tashan/tashan.png"
              alt="Tashan Tactile Sensor"
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <DistributorCertificate
        image="/certifications/tashan-distributor.jpg"
        imageWidth={1114}
        imageHeight={785}
        brand="Tashan (Beijing Tashan Technology)"
        isKo={isKo}
        descriptionKo="리파인(주)는 Tashan 촉각 센서(센서·모듈·개발 키트)의 대한민국 공식 대리점입니다."
        descriptionEn="Refind Inc. is the authorized distributor of Tashan tactile sensors (sensors, modules, development kits) in South Korea."
      />


      <section className="max-w-7xl mx-auto px-6 py-12">
        <Link href="/products/physical-ai/ts-echo" className="group flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-2xl bg-slate-50 border border-slate-200 p-7 md:p-9 hover:border-slate-400 transition-colors">
          <div><p className="text-xs font-bold tracking-widest text-primary-600 mb-3">TASHAN TS-ECHO</p><h2 className="text-2xl font-bold mb-2">{isKo ? "사람의 손에서 촉각 데이터를 수집하세요" : "Capture tactile data from human demonstrations"}</h2><p className="text-sm text-slate-500">{isKo ? "착용형 촉각 데이터 글러브 · 제품 소개와 공개 사양" : "Wearable tactile data capture · Overview and specifications"}</p></div>
          <span className="text-sm font-semibold whitespace-nowrap">{isKo ? "제품 살펴보기" : "Explore TS-ECHO"} →</span>
        </Link>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-10">
            {isKo ? "핵심 특징" : "Key Features"}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: isKo ? "멀티모달 촉각 정보" : "Multi-Modal Tactile Info",
                desc: isKo
                  ? "힘·압력 분포·온도·재질·근접 거리를 동시에 감지. 다중 센서 융합으로 정확한 조작을 구현합니다."
                  : "Simultaneously detects force, pressure distribution, temperature, material, and proximity. Multi-sensor fusion enables precise manipulation.",
              },
              {
                title: isKo ? "초고감도 센싱" : "Ultra-High Sensitivity",
                desc: isKo
                  ? "수 그램 단위의 미세한 힘도 감지. 반응 지연을 최소화해 정밀 조립 및 실험용 로봇에 최적화됩니다."
                  : "Detects forces as small as a few grams. Minimizes response delay for precision assembly and experimental robots.",
              },
              {
                title: isKo ? "비접촉 근접 감지" : "Proximity Perception",
                desc: isKo
                  ? "물체에 닿기 전 1~2cm 거리에서 존재를 미리 감지. 사전 회피 제어와 소프트 터치를 구현합니다."
                  : "Detects object presence 1–2cm before contact. Enables pre-emptive avoidance control and soft touch.",
              },
              {
                title: isKo ? "동적 마찰력 센싱" : "Dynamic Tangent Force",
                desc: isKo
                  ? "미끄럼 발생을 실시간 예측해 파지력을 자동 조정. 동적 작업 환경에서의 안전성을 향상합니다."
                  : "Real-time slip prediction with automatic grip force adjustment. Improves safety in dynamic work environments.",
              },
            ].map((v, i) => (
              <div key={i} className="border-t-2 border-gray-900 pt-4">
                <h3 className="text-base font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spec Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
            {isKo ? "제품 사양" : "Specifications"}
          </p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-10 tracking-tight">
            {isKo ? "Tashan 센서 모델 비교" : "Tashan Sensor Model Comparison"}
          </h2>
          <div className="mb-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
              {["TS-F-A", "TS-F-A2", "TS-F-B", "TS-F-C", "TS-E-A", "TS-E-B"].map((model) => (
                <div key={model} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <div className="relative h-32 bg-gray-50">
                    <Image
                      src={`/products/sensors/tashan/models/${model.toLowerCase()}.png`}
                      alt={model}
                      fill
                      className="object-contain p-4"
                      sizes="(max-width: 768px) 33vw, 16vw"
                    />
                  </div>
                  <p className="text-center text-xs font-bold text-[#E1251B] py-2 border-t border-gray-100">{model}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-900">
                  <th className="text-left px-5 py-4 text-xs font-semibold text-gray-500 whitespace-nowrap">{isKo ? "항목" : "Item"}</th>
                  {["TS-F-A", "TS-F-A2", "TS-F-B", "TS-F-C", "TS-E-A", "TS-E-B"].map((model) => (
                    <th key={model} className="text-center px-5 py-4 text-xs font-bold text-[#E1251B] whitespace-nowrap">{model}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { label: isKo ? "센싱 방식" : "Sensing Type", values: ["3D Force Sensing", "Matrix Sensing", "Multi-modal Sensing", "Multi-modal Sensing (Nail Type)", "3D Force Sensing", "Matrix Sensing"] },
                  { label: "Normal Force Range", values: ["0 – 20 N", "0 – 50 N", "0 – 20 N", "0 – 20 N", "0 – 50 N", "0 – 50 N"] },
                  { label: "Normal Resolution", values: ["0.1 N", "0.1 N", "0.1 N", "0.1 N", "0.1 N", "0.05 N"] },
                  { label: "Tangential Resolution", values: ["0.25 N", "0.25 N", "0.25 N", "0.25 N", "0.25 N", "0.25 N"] },
                  { label: "Accuracy", values: ["5% FS", "5% FS", "5% FS", "5% FS", "5% FS", "5% FS"] },
                  { label: isKo ? "비접촉 감지" : "Proximity", values: ["≥ 1 cm", "≥ 1 cm", "≥ 1 cm", "≥ 2 cm", "≥ 1.5 cm", "≥ 1.5 cm"] },
                ].map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? "" : "bg-gray-50/40"}>
                    <td className="px-5 py-3.5 font-semibold text-gray-700 whitespace-nowrap">{row.label}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="px-5 py-3.5 text-center text-gray-700 text-xs">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Video */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
            {isKo ? "제품 영상" : "Product Video"}
          </p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-10 tracking-tight">
            {isKo ? "Tashan 센서 동작 영상" : "Tashan Sensor in Action"}
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { id: "_-5LqwTmi9o", title: isKo ? "Tashan 센서 동작 시연" : "Tashan Sensor Demo" },
              { id: "jN6dp4Qjaz4", title: isKo ? "Tashan 센서 활용 사례" : "Tashan Sensor Application" },
            ].map((v, i) => (
              <div key={i}>
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <div className="relative w-full aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${v.id}`}
                      title={v.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-700 mt-3 text-center">{v.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases GIF */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
            {isKo ? "활용 사례" : "Use Cases"}
          </p>
          <h2 className="text-2xl font-extrabold text-white mb-12 tracking-tight">
            {isKo ? "다양한 환경에서의 실제 동작" : "Real-World Applications"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            {[
              { file: "image.gif",  label: isKo ? "정밀 파지" : "Precision Grasping" },
              { file: "image2.gif", label: isKo ? "비정형 물체 파지" : "Fragile Object Handling" },
              { file: "image3.gif", label: isKo ? "인간-로봇 협업" : "Human-Robot Interaction" },
              { file: "image4.gif", label: isKo ? "AI 강화학습" : "AI Reinforcement Learning" },
            ].map((g, i) => (
              <div key={i} className="group relative aspect-video overflow-hidden rounded-xl">
                <img
                  src={`/products/sensors/tashan/${g.file}`}
                  alt={g.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white/90">{g.label}</span>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { num: "01", title: isKo ? "정밀 전자부품 조립" : "Precision Assembly", desc: isKo ? "미세 힘 감지로 부품 파손 없이 정밀 조립 자동화" : "Automate precision assembly without part damage via fine force detection" },
              { num: "02", title: isKo ? "비정형 물체 파지" : "Fragile Object Handling", desc: isKo ? "파손 주의 물체도 안전하게 핸들링하는 지능형 그립 제어" : "Intelligent grip control for safe handling of fragile and irregular objects" },
              { num: "03", title: isKo ? "협동로봇 안전 HRI" : "Safe HRI", desc: isKo ? "사람 접촉 감지 및 즉각 반응으로 안전한 인간-로봇 협업 구현" : "Safe human-robot collaboration through touch detection and instant response" },
              { num: "04", title: isKo ? "AI 강화학습 & 디지털 트윈" : "AI Learning & Digital Twin", desc: isKo ? "NVIDIA Isaac Sim 연동으로 촉각 데이터 기반 AI 학습 가속화" : "Accelerate tactile data-based AI learning via NVIDIA Isaac Sim integration" },
            ].map((u, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-xs font-bold text-white/20 mb-2">{u.num}</div>
                <h3 className="text-sm font-bold text-white mb-2">{u.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision-Touch Fusion */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
            Vision–Touch Fusion Technology Platform
          </p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4 tracking-tight">
            {isKo ? "로봇이 '보고' 동시에 '느끼는' 새로운 지능의 시대" : "A New Era of Intelligence — Robots That See and Feel Simultaneously"}
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed max-w-3xl mb-3">
            {isKo
              ? "Vision–Touch Fusion 플랫폼은 카메라 기반의 시각 정보(Vision)와 AI 촉각 센서(Touch)를 통합하여 로봇이 사람의 인지 과정처럼 환경을 이해하도록 만드는 차세대 지능형 인터페이스입니다."
              : "The Vision–Touch Fusion platform integrates camera-based visual information (Vision) with AI tactile sensors (Touch) — a next-generation intelligent interface that enables robots to understand their environment like human cognition."}
          </p>
          <p className="text-sm text-gray-500 leading-relaxed max-w-3xl mb-10">
            {isKo
              ? "이 기술은 단순한 물체 인식이나 힘 감지를 넘어, 기계가 스스로 사물을 보고 판단하고 조작하는 능력을 극적으로 향상시킵니다."
              : "Beyond simple object recognition or force detection, this technology dramatically enhances a machine's ability to see, judge, and manipulate objects on its own."}
          </p>

          <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
            {/* Image */}
            <div className="relative w-full h-80 bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
              <Image
                src="/products/sensors/tashan/53-tashan.jpg"
                alt="Vision-Touch Fusion Platform"
                fill
                className="object-contain p-4"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Text */}
            <div>
              <h3 className="text-lg font-extrabold text-gray-900 mb-4">
                Vision + Tactile = {isKo ? "초정밀 물체 이해" : "Ultra-Precise Object Understanding"}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                {isKo
                  ? "로봇은 카메라로 물체의 형상·위치·재질을 파악하고, 촉각센서로 힘·압력·미끄럼·질감·접촉 상태를 동시에 분석합니다."
                  : "Robots use cameras to understand object shape, position, and material — while tactile sensors simultaneously analyze force, pressure, slip, texture, and contact state."}
              </p>
              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-5 mb-4">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {isKo
                    ? "Vision만 의존하는 로봇은 빛, 그림자, 반사광, 가려진 물체 등에 취약합니다. 하지만 Vision–Touch Fusion은 촉각이 시각의 불확실성을 보완하고 시각이 촉각의 한계를 보완하여 어떤 환경에서도 높은 안정성을 유지합니다."
                    : "Robots relying solely on vision are vulnerable to lighting, shadows, reflections, and occluded objects. But Vision–Touch Fusion keeps touch compensating for visual uncertainty and vision compensating for tactile limitations — maintaining high stability in any environment."}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-900 mb-1">Vision</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {isKo ? "형상·위치·재질 파악" : "Shape, position & material"}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-900 mb-1">Touch</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {isKo ? "힘·압력·미끄럼·질감" : "Force, pressure, slip & texture"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NVIDIA Isaac Sim */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
              NVIDIA Isaac Sim
            </p>
            <h2 className="text-2xl font-extrabold text-white mb-4 tracking-tight">
              {isKo ? "NVIDIA Isaac Sim 공식 촉각 센서 파트너" : "Official Tactile Sensor Partner for NVIDIA Isaac Sim"}
            </h2>
            <p className="text-sm text-white/60 leading-relaxed mb-8">
              {isKo
                ? "NVIDIA Isaac Sim에서 촉각 센서로 유일하게 등록된 파트너입니다. AI 기반 로봇 개발, 시뮬레이션, 데이터 생성, 강화학습, 디지털 트윈 운영 전 영역에 걸쳐 활용할 수 있습니다."
                : "The only tactile sensor officially registered in NVIDIA Isaac Sim. Applicable across AI-based robot development, simulation, data generation, reinforcement learning, and digital twin operations."}
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                isKo ? "AI 로봇 개발" : "AI Robot Dev",
                isKo ? "시뮬레이션" : "Simulation",
                isKo ? "데이터 생성" : "Data Generation",
                isKo ? "강화학습" : "Reinforcement Learning",
                isKo ? "디지털 트윈" : "Digital Twin",
              ].map((tag, i) => (
                <span key={i} className="px-3 py-1.5 bg-white/10 text-white/70 rounded-full text-xs font-medium border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="relative h-64 md:h-80">
            <Image
              src="/products/sensors/tashan/image.png"
              alt="NVIDIA Isaac Sim Integration"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-10">
            {isKo ? "탑재 제품" : "Products with Tashan"}
          </p>
          <div className="grid md:grid-cols-2 gap-5 max-w-2xl">
            {[
              {
                href: `/products/robot-hand/ap001`,
                name: "ROH-AP001",
                desc: isKo ? "Tashan 포스센서 내장 — 실시간 힘 피드백 로봇핸드" : "Tashan integrated — Real-time force feedback robot hand",
              },
              {
                href: `/products/robot-hand/ap002`,
                name: "ROH-AP002",
                desc: isKo ? "3D 포스센서 + 팜 매트릭스 — 고성능 촉각 로봇핸드" : "3D force sensor + palm matrix — High-performance tactile robot hand",
              },
            ].map((p, i) => (
              <Link key={i} href={p.href}
                className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 hover:shadow-sm transition-all group">
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-900 mb-1">{p.name}</div>
                  <div className="text-xs text-gray-400">{p.desc}</div>
                </div>
                <svg className="w-4 h-4 text-gray-300 group-hover:text-[#E1251B] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Cases */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
            {isKo ? "납품 사례" : "Delivery Cases"}
          </p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-10 tracking-tight">
            {isKo ? "실제 적용 사례" : "Real-World Applications"}
          </h2>
          <div className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden border border-gray-100 bg-white">
            <Image
              src="/products/sensors/tashan/3.jpg"
              alt={isKo ? "Tashan 납품 사례" : "Tashan Delivery Cases"}
              width={1200}
              height={800}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-bold tracking-[3px] text-[#E1251B] uppercase mb-4">
            {isKo ? "개발 자료" : "Resources & Downloads"}
          </p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-10 tracking-tight">
            {isKo ? "매뉴얼 · SDK · 전용 소프트웨어" : "Manuals · SDK · Dedicated Software"}
          </h2>

          {/* Manuals */}
          <p className="text-xs font-bold tracking-[2px] text-gray-400 uppercase mb-4">
            {isKo ? "제품 매뉴얼" : "Product Manuals"}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
            {[
              { model: "TS-F-A", href: "/downloads/tashan/manuals/Tashan-TS-F-A-Manual.docx", type: "DOCX", size: "1.7 MB" },
              { model: "TS-F-A2", href: "/downloads/tashan/manuals/Tashan-TS-F-A2-Manual.pdf", type: "PDF", size: "1.7 MB" },
              { model: "TS-F-B", href: "/downloads/tashan/manuals/Tashan-TS-F-B-Manual.pdf", type: "PDF", size: "1.6 MB" },
              { model: "TS-F-C", href: "/downloads/tashan/manuals/Tashan-TS-F-C-Manual.pdf", type: "PDF", size: "2.5 MB" },
              { model: "TS-E-A", href: "/downloads/tashan/manuals/Tashan-TS-E-A-Manual.docx", type: "DOCX", size: "1.8 MB" },
              { model: "TS-E-B", href: "/downloads/tashan/manuals/Tashan-TS-E-B-Manual.pdf", type: "PDF", size: "0.8 MB" },
            ].map((m) => (
              <a key={m.model} href={m.href} download
                className="flex flex-col items-center gap-2 bg-gray-50 rounded-2xl p-4 border border-gray-100 hover:border-primary-300 hover:shadow-md transition-all text-center">
                <span className="text-sm font-bold text-gray-900">{m.model}</span>
                <span className="text-[10px] font-semibold text-gray-400">{m.type} · {m.size}</span>
                <span className="inline-flex items-center text-xs font-semibold text-[#E1251B] mt-1">
                  {isKo ? "다운로드" : "Download"}
                  <svg className="ml-1 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </span>
              </a>
            ))}
          </div>

          {/* SDK */}
          <p className="text-xs font-bold tracking-[2px] text-gray-400 uppercase mb-4">SDK</p>
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {[
              {
                title: isKo ? "Python SDK (데모 포함)" : "Python SDK (with Demo)",
                href: "/downloads/tashan/sdk/Tashan-Python-SDK-Demo.zip",
                size: "1.2 MB",
              },
              {
                title: "C SDK",
                href: "/downloads/tashan/sdk/Tashan-C-SDK.zip",
                size: "27.8 MB",
              },
              {
                title: isKo ? "Python 개발 패키지 (TS-E-B)" : "Python Dev Package (TS-E-B)",
                href: "/downloads/tashan/sdk/Tashan-Python-Dev-TS-E-B.zip",
                size: "2.3 MB",
              },
            ].map((s) => (
              <a key={s.title} href={s.href} download
                className="block bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-primary-300 hover:shadow-md transition-all">
                <h3 className="text-sm font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-xs text-gray-400 mb-4">ZIP · {s.size}</p>
                <span className="inline-flex items-center text-xs font-semibold text-[#E1251B]">
                  {isKo ? "다운로드" : "Download"}
                  <svg className="ml-1 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </span>
              </a>
            ))}
          </div>

          {/* Dedicated Software */}
          <p className="text-xs font-bold tracking-[2px] text-gray-400 uppercase mb-4">
            {isKo ? "전용 소프트웨어" : "Dedicated Software"}
          </p>
          <a href="/downloads/tashan/software/Tashan-Tactile-Sensor-Software.zip" download
            className="flex items-center justify-between gap-4 bg-gray-50 rounded-2xl border border-gray-100 px-6 py-5 hover:border-primary-300 hover:shadow-md transition-all mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">
                {isKo ? "Tashan 촉각 센서 전용 소프트웨어" : "Tashan Tactile Sensor Software"}
              </h3>
              <p className="text-xs text-gray-400">ZIP · 23.5 MB</p>
            </div>
            <span className="inline-flex items-center text-xs font-semibold text-[#E1251B] shrink-0">
              {isKo ? "다운로드" : "Download"}
              <svg className="ml-1 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </span>
          </a>
          <p className="text-xs text-gray-400">
            {isKo
              ? "설치 순서: 1) 드라이버 설치 (CH341PAR.exe) → 2) SensorShow.exe 실행"
              : "Install order: 1) Install driver (CH341PAR.exe) → 2) Run SensorShow.exe"}
          </p>
        </div>
      </section>


      {/* CTA */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">
            {isKo ? "촉각 지능을 로봇에 더하세요" : "Add Tactile Intelligence to Your Robot"}
          </h2>
          <p className="text-white/50 mb-8 text-sm">
            {isKo ? "리파인 전문가가 최적의 센서 솔루션을 제안해 드립니다." : "Refind experts will propose the optimal sensor solution."}
          </p>
          <a href="https://form.naver.com/response/WxUcn3MgR1ouvktOE4JwYA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3.5 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition-colors text-sm">
            {isKo ? "문의하기" : "Contact Us"}
          </a>
          <div className="mt-10 pt-8 border-t border-white/10" />
        </div>
      </section>
    </div>
  );
}
