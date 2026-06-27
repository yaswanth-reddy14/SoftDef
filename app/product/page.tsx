import { FloraVisionPage } from "@/components/FloraVisionPage";

export default function StorefrontPreview() {
  return (
    <main className="grid min-h-screen place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#0d180d_0%,#020502_65%,#010301_100%)] px-4 py-16 text-white">
      <section
        aria-label="FloraVision storefront"
        className="relative h-[min(1440px,82vh)] w-[min(770px,78vw)] overflow-hidden rounded-[7px] border-[4px] border-black bg-[#142114] shadow-[0_80px_200px_rgba(100,200,100,0.18),0_0_160px_rgba(80,180,80,0.12),0_0_60px_rgba(150,255,150,0.08)]"
      >
        <div className="origin-top-left scale-[0.513]">
          <div className="w-[1500px]">
            <FloraVisionPage framed />
          </div>
        </div>
      </section>
    </main>
  );
}
