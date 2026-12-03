import Image from "next/image";

export default function TashanLogo() {
  return (
    <div className="mb-6 inline-flex items-center rounded-xl bg-white px-4 py-3">
      <Image
        src="/tashan-logo.png"
        alt="TASHAN"
        width={306}
        height={105}
        className="h-auto w-32 md:w-40"
      />
    </div>
  );
}
