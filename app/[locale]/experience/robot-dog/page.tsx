import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

interface Props { params: Promise<{ locale: string }> }
const inquiry = "https://form.naver.com/response/WxUcn3MgR1ouvktOE4JwYA";
const assets = "/experience/robot-dog";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ko = (await params).locale === "ko";
  const title = ko ? "매직독 로봇개 퍼포먼스 · 행사 시연과 포토타임" : "Magicdog Robot Dog Performance";
  const description = ko ? "전시·축제·기관 행사를 위한 리파인 로봇개 퍼포먼스. 동작 시연과 포토타임, 회차 구성과 현장 운영 조건을 상담하세요." : "Robot dog demonstrations and photo sessions for exhibitions, festivals and institutional events. Plan your program with REFIND.";
  return { title, description, alternates: { canonical: `${ko ? "" : "/eng"}${assets}` }, openGraph: { title, description, images: [`${assets}/hero-product.webp`] } };
}

export default async function RobotDogPage({ params }: Props) {
  const ko = (await params).locale === "ko";
  const t = (kr: string, en: string) => ko ? kr : en;
  const schedule = [
    [t("도입", "Introduction"), t("약 1분", "1 min"), t("로봇 등장과 진행자 소개. 관람 위치와 진행 순서를 안내합니다.", "Introduce the robot and explain the viewing area and program.")],
    [t("특기 시연", "Demonstration"), t("약 3분", "3 min"), t("현장에서 실행을 확인한 동작 2–3개를 운영자가 순서대로 선보입니다.", "An operator runs two or three movements verified for the venue.")],
    [t("댄스", "Dance"), t("약 2분", "2 min"), t("춤 하이라이트를 시연합니다. 실제 재생 길이에 맞춰 조정합니다.", "Show a dance highlight, adjusted to the actual playback duration.")],
    [t("포토타임", "Photo session"), t("약 4분", "4 min"), t("정지 상태의 로봇과 한 팀씩 사진을 촬영합니다.", "Invite one group at a time for photos with the stationary robot.")],
  ];
  return <div className="pt-16 bg-white text-gray-900">
    <section className="bg-[#10151c] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs tracking-[0.2em] font-bold text-red-400 mb-6">ROBOT EXPERIENCE · MAGICDOG</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight break-keep">{t("관람에서 참여로 이어지는", "A performance to watch.")}<br />{t("로봇개 퍼포먼스", "A moment to share.")}</h1>
          <p className="mt-7 text-lg leading-8 text-gray-300 break-keep">{t("전시·축제·기관 행사에 로봇을 직접 만나는 시간을 더하세요. 동작 시연과 춤, 정지 상태의 포토타임을 행사 조건에 맞춰 구성합니다.", "Bring robot dog demonstrations, dance highlights and stationary photo sessions to your event. We plan the program around your venue and audience.")}</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href={inquiry} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white text-gray-900 px-6 py-3 font-bold text-sm">{t("행사 운영 문의", "Plan your event")} ↗</a><a href="#program" className="rounded-full border border-white/30 px-6 py-3 text-sm">{t("프로그램 살펴보기", "Explore the program")} ↓</a></div>
        </div>
        <figure className="rounded-[2rem] bg-white p-5 md:p-8 shadow-2xl shadow-black/20"><div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={`${assets}/hero-product.webp`} alt={t("매직독 로봇개 제품 이미지", "Magicdog robot dog product image")} fill priority className="object-contain scale-[1.02]" sizes="(max-width:1024px) 100vw, 50vw" /></div><figcaption className="border-t border-gray-100 pt-4 flex items-center justify-between text-xs tracking-widest text-gray-500"><span>MAGICDOG</span><a href="#demo" className="font-bold text-gray-900">{t("실제 움직임 보기", "Watch it move")} ↘</a></figcaption></figure>
      </div>
    </section>
    <section id="demo" className="py-20 bg-gray-50 scroll-mt-28"><div className="max-w-7xl mx-auto px-6">
      <div className="md:flex items-end justify-between gap-8 mb-9"><div><p className="text-xs font-bold tracking-widest text-primary-600 mb-4">WATCH MAGICDOG</p><h2 className="text-3xl md:text-4xl font-bold break-keep">{t("매직독의 움직임을 직접 확인하세요", "See Magicdog in motion")}</h2></div><p className="text-sm text-gray-500 mt-4 md:mt-0">{t("실제 시연 · 약 2분 30초 · 원본 소리 포함", "Actual demonstration · 2 min 30 sec · original audio")}</p></div>
      <div className="overflow-hidden rounded-2xl bg-black shadow-lg"><video controls playsInline preload="none" poster={`${assets}/video-poster.webp`} aria-label={t("매직독 실제 동작 시연 영상", "Magicdog movement demonstration")} className="w-full aspect-video"><source src={`${assets}/performance.mp4`} type="video/mp4" /><a href={`${assets}/performance.mp4`}>{t("시연 영상 열기", "Open demonstration video")}</a></video></div>
      <p className="mt-4 text-sm leading-7 text-gray-500">{t("동작명이 표시된 실제 시연 모음입니다. 행사에서 선보일 동작과 순서는 장소·운영 조건에 맞춰 협의합니다.", "A real demonstration compilation with Korean movement labels. Event movements and running order are agreed for the venue and operating conditions.")}</p>
    </div></section>
    <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={`${assets}/audience.webp`} alt={t("전시장에서 로봇개를 살펴보는 관람객", "Visitors observing a robot dog at an exhibition")} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" /></figure>
      <div><p className="text-xs font-bold tracking-widest text-primary-600 mb-5">MEET THE ROBOT</p><h2 className="text-3xl md:text-4xl font-bold mb-6 break-keep">{t("움직임을 보고 함께 사진을 남기는 시간", "Watch the movement. Capture the moment.")}</h2><p className="text-gray-600 leading-8">{t("정해진 회차에 로봇이 등장해 볼거리를 만들고, 시연 후에는 참여자를 안내해 사진 촬영으로 이어갑니다. 사진은 기존 전시 현장 자료이며, 실제 동작과 운영 구성은 행사별로 협의합니다.", "Scheduled demonstrations draw attention, followed by guided photo sessions. These images show previous exhibition settings; movements and arrangements are agreed for each event.")}</p></div>
    </section>
    <section id="program" className="py-20 bg-gray-50 scroll-mt-28"><div className="max-w-7xl mx-auto px-6">
      <p className="text-xs font-bold tracking-widest text-primary-600 mb-4">PROGRAM</p><h2 className="text-3xl md:text-4xl font-bold mb-5">{t("시연과 포토타임을 한 회차로", "One session, from show to photos")}</h2><p className="text-gray-500 mb-10">{t("회당 약 10분 구성 예시입니다. 동작 길이와 현장 여건에 따라 조정하며 회차 사이 점검·휴식 시간을 별도로 편성합니다.", "An example ten-minute session. Timing varies with movements and venue conditions; inspections and breaks are scheduled separately.")}</p>
      <div className="grid md:grid-cols-4 gap-6">{schedule.map(([name,time,desc],i)=><div key={name} className="border-t-2 border-gray-900 pt-5"><span className="text-xs font-bold text-primary-600">0{i+1} · {time}</span><h3 className="text-xl font-bold mt-4 mb-3">{name}</h3><p className="text-sm leading-7 text-gray-600">{desc}</p></div>)}</div>
    </div></section>
    <section className="py-20 max-w-7xl mx-auto px-6"><p className="text-xs font-bold tracking-widest text-primary-600 mb-4">ON-SITE OPERATION</p><h2 className="text-3xl md:text-4xl font-bold mb-10">{t("행사 공간과 운영을 함께 준비합니다", "Plan the space and the operation")}</h2><div className="grid md:grid-cols-2 gap-8">{[
      [t("운영자와 안내 담당", "Operation and guidance"),t("소규모 행사 기준 운영자 1명과 진행·안내 1명의 배치안입니다. 주최 측 안내 인력 배치 여부와 행사 규모에 따라 구성을 협의합니다.", "A small-event proposal includes one robot operator and one host or guide. Staffing is agreed with the organizer.")],
      [t("시연 구역과 관람 구역", "Demonstration and viewing zones"),t("선택 동작의 이동 범위와 관람 인원에 맞춰 구역을 나눕니다. 평탄하고 미끄럽지 않은 바닥, 충전 전원, 장비 대기 공간을 준비합니다.", "Separate the demonstration and viewing areas. Provide a level, non-slip floor, charging power and equipment space.")],
      [t("리허설과 상태 점검", "Rehearsal and inspections"),t("시작 전 배터리·앱 연결·선택 동작을 점검합니다. 시연 중 기기 이상이나 관람객 진입이 있으면 중지하고 상태를 확인합니다.", "Check the battery, app connection and selected movements before starting. Stop for equipment issues or entry into the demonstration area.")],
      [t("포함 범위 확인", "Agree the scope"),t("기본 제안은 로봇개 1대와 운영자, 동작 시연입니다. 음향·촬영·추가 진행 인력은 별도 협의합니다. 직접 조종·접촉, 음악 변경과 자동 대화 등은 기본 제공으로 약속하지 않습니다.", "The base proposal covers one robot dog, an operator and demonstrations. Audio, photography and extra staff are agreed separately. Direct control, touching, music changes and automated conversation are not promised as standard.")],
    ].map(([title,desc])=><div key={title} className="border-t border-gray-200 pt-5"><h3 className="font-bold text-lg mb-3">{title}</h3><p className="text-gray-600 text-sm leading-7">{desc}</p></div>)}</div></section>
    <section className="py-20 bg-gray-950 text-white"><div className="max-w-3xl mx-auto px-6 text-center"><p className="text-xs tracking-widest text-red-400 mb-5">LET’S PLAN YOUR EVENT</p><h2 className="text-3xl md:text-4xl font-bold mb-6">{t("행사에 맞는 운영 견적을 제안합니다", "A program built around your event")}</h2><p className="text-gray-300 leading-8 mb-8">{t("날짜·장소, 실내·실외, 예상 관람 인원과 희망 운영 시간·회차를 알려주세요. 장비·운영 인력·운송과 추가 구성의 포함 범위를 확인해 제안드립니다.", "Tell us the date, venue, indoor or outdoor setting, expected audience and preferred session schedule. We will propose equipment, staffing, transport and optional services.")}</p><a href={inquiry} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-white text-gray-900 px-8 py-4 text-sm font-bold">{t("매직독 행사 문의하기", "Contact REFIND")} ↗</a><p className="mt-6 text-sm text-gray-400">070-4837-2829 · refind@refind.kr</p><Link href="/card-news" className="inline-block mt-6 text-sm underline underline-offset-4 text-gray-400">{t("리파인 소식 보기", "Read REFIND stories")}</Link></div></section>
  </div>;
}
