// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "../globals.css";

// // 統一全域字型配置 (與 layout / about 完全一致)
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
//   weight: ["400", "500", "700"],
// });

// export const metadata: Metadata = {
//   title: "服務項目 | LOVELY PLUS 專業影視製作",
//   description: "戲劇製作、電視節目、廣告拍攝、動畫設計、360°VR全景拍攝、Matterport 3D立體空間製作",
//   icons: {
//     icon: "/favicon.ico",
//   },
// };

// export default function ServicePage() {
//   // 影片製作服務分類
//   const videoServices = [
//     "DRAMA 戲劇製作",
//     "TV SHOWS 電視節目",
//     "TV COMMERCIAL 廣告拍攝",
//     "MUSIC VIDEOS 音樂錄影帶",
//     "EVENTS & LIVE 活動直播",
//   ];

//   return (
//     <div className="bg-black min-h-dvh">
//       <div className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24`}>
        
//         {/* 頁面頂部標題區 - 漸變設計 + 副標題 */}
//         <header className="mb-20 text-center md:text-left">
//           <p className="text-amber-500 tracking-[0.3em] text-sm mb-4 uppercase">Our Professional Services</p>
//           <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
//             全方位影視製作服務
//           </h1>
//           <p className="text-amber-100/70 max-w-2xl text-base md:text-lg leading-relaxed">
//             LOVELY PLUS 擁有專業影視製作團隊，深耕香港影視產業多年，為各大品牌、企業、機構提供高質量拍攝、動畫、VR全景定製服務，打造專屬視覺影像價值。
//           </p>
//         </header>

//         {/* 1. 影片製作區塊 - 卡片設計 */}
//         <section className="mb-24">
//           <div className="group relative border border-amber-900/40 rounded-2xl p-8 md:p-12 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
//             {/* 裝飾光影層 */}
//             <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-amber-500/5 rounded-2xl blur-3xl group-hover:bg-amber-500/10 transition-all duration-500"></div>
            
//             <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-6 relative z-10">
//               VIDEOS PRODUCTION 影片製作
//             </h2>

//             {/* 服務標籤列表 */}
//             <div className="flex flex-wrap gap-3 mb-10 relative z-10">
//               {videoServices.map((item, idx) => (
//                 <span 
//                   key={idx} 
//                   className="px-4 py-2 bg-amber-900/20 border border-amber-700/50 rounded-full text-amber-300 text-sm hover:bg-amber-600/20 hover:text-yellow-100 transition-all duration-300"
//                 >
//                   {item}
//                 </span>
//               ))}
//             </div>

//             {/* 品牌案例介紹 */}
//             <div className="text-amber-100/80 space-y-4 leading-loose relative z-10">
//               <p>
//                 LO＋VELY 深度參與香港影視產業，曾協助製作 VIU TV 熱門節目《阿美利堅有外星人》、《婚姻五重奏》，並獨立監製出品《職時交換》，累積豐富的影視項目執行經驗。
//               </p>
//               <p>
//                 長期為各大知名品牌、企業及公營機構提供定製化影像拍攝服務，合作客戶涵蓋美肌之誌、雞仔嘜、匯豐銀行 HSBC、星展銀行 DBS、香港公開大學 OUHK 等，按需提供多元化影像解決方案。
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* 2. 動畫製作區塊 */}
//         <section className="mb-24">
//           <div className="group relative border border-amber-900/40 rounded-2xl p-8 md:p-12 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
//             <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-amber-500/5 rounded-2xl blur-3xl group-hover:bg-amber-500/10 transition-all duration-500"></div>

//             <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-6 relative z-10">
//               ANIMATIONS 專業動畫製作
//             </h2>

//             <div className="text-amber-100/80 leading-loose relative z-10">
//               <p>
//                 因應市場數位轉型趨勢，我司拓展專業動畫設計與製作業務，擁有成熟的動畫製作流程與設計團隊。先後為政府資訊科技辦公室、香港地球之友、星展銀行 DBS 等機構定制高品質動畫短片，適用於品牌宣傳、政策推廣、產品介紹、企業科普等多場景使用。
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* 3. 360°VR / 3D 全景拍攝 - 雙欄卡片設計 */}
//         <section className="mb-12">
//           <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-10 pb-4 border-b border-amber-800/60">
//             360°VR & MATTERPORT 3D 全景技術
//           </h2>

//           <div className="grid md:grid-cols-2 gap-8">
//             {/* 360°VR 全景拍攝 */}
//             <div className="group border border-amber-900/40 rounded-2xl p-8 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
//               <h3 className="text-xl font-semibold text-yellow-300 mb-5">360° VR 全景拍攝</h3>
//               <p className="text-amber-100/80 leading-loose">
//                 採用專業級360°全景攝影器材，支持室內外全場景拍攝，包含婚禮場地、室內設計空間、戶外活動、海底場景等特殊場地。無縫還原現場真實環境，搭配獨家360°實景音效，用戶可透過手機、VR眼鏡沉浸式觀看，打造身臨其境的視聽體驗。
//               </p>
//             </div>

//             {/* Matterport 3D 立體建模 */}
//             <div className="group border border-amber-900/40 rounded-2xl p-8 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
//               <h3 className="text-xl font-semibold text-yellow-300 mb-5">Matterport 3D 立體建模</h3>
//               <p className="text-amber-100/80 leading-loose">
//                 運用最新紅外線掃描技術，高精度還原室內空間結構，生成360°立體模型與平面施工圖。支持第一視角點擊導覽，可通過手機、電腦、平板隨時瀏覽，廣泛應用於樓盤展示、商鋪空間、展廳、寫字樓等場景，為企業打造數位化線上空間展覽。
//               </p>
//             </div>
//           </div>
//         </section>

//       </div>
//     </div>
//   );
// }

//src/app/service/page.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Image from "next/image";
// 圖片資源自行替換路徑
import videoServiceImg from '../../../public/Service_production.avif';
import vrServiceImg1 from '../../../public/Service_VR1.avif';
import vrServiceImg2 from '../../../public/Service_VR2.avif';


// 統一全域字型配置 (與 layout / about 完全一致)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "服務項目 | LOVELY PLUS 專業影視製作",
  description: "戲劇製作、電視節目、廣告拍攝、動畫設計、360°VR全景拍攝、Matterport 3D立體空間製作",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function ServicePage() {
  // 影片製作服務分類
  const videoServices = [
    "DRAMA 戲劇製作",
    "TV SHOWS 電視節目",
    "TV COMMERCIAL 廣告拍攝",
    "MUSIC VIDEOS 音樂錄影帶",
    "TRAINING VIDEOS 企業宣傳",
    "EVENTS & LIVE 活動直播",
  ];

  return (
    <div className="bg-black min-h-dvh">
      <div className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24`}>
        
        {/* 頁面頂部標題區 */}
        <header className="mb-20 text-center md:text-left">
          <p className="text-amber-500 tracking-[0.3em] text-sm mb-4 uppercase">Our Professional Services</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
            全方位影視製作服務
          </h1>
          <p className="text-amber-100/70 max-w-2xl text-base md:text-lg leading-relaxed">
            LOVELY PLUS 擁有專業影視製作團隊，深耕香港影視產業多年，為各大品牌、企業、機構提供高質量拍攝、動畫、VR全景定製服務，打造專屬視覺影像價值。
          </p>
        </header>

        {/* 1. VIDEOS PRODUCTION 影片製作｜左30%圖片(100vh)，右70%文字 */}
        <section className="mb-24 grid grid-cols-1 md:grid-cols-[30%_70%] gap-8">
          {/* 左側圖片 */}
          <div className="relative hidden md:flex md:min-h-[70vh] rounded-2xl overflow-hidden">
            <Image
              src={videoServiceImg}
              alt="影片製作"
              fill
              className="object-cover"
            />
          </div>
          {/* 右側內容區 */}
          <div className="group relative border border-amber-900/40 rounded-2xl p-8 md:p-12 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] self-center">
            <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-amber-500/5 rounded-2xl blur-3xl group-hover:bg-amber-500/10 transition-all duration-500"></div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-6 relative z-10">
              VIDEOS PRODUCTION 影片製作
            </h2>

            <div className="flex flex-wrap gap-3 mb-10 relative z-10">
              {videoServices.map((item, idx) => (
                <span 
                  key={idx} 
                  className="px-4 py-2 bg-amber-900/20 border border-amber-700/50 rounded-full text-amber-300 text-sm hover:bg-amber-600/20 hover:text-yellow-100 transition-all duration-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="text-amber-100/80 space-y-4 leading-loose relative z-10">
              <p>
                LO＋VELY曾參與99台VIU TV 節目製作 《阿美利堅有外星人》、《婚姻五重奏》 以及監製出品《職時交換》。 
              </p>
              <p>
                其後為多個品牌及企業拍攝廣告及製作 包括美容及時尚類品牌如「美肌之誌」、「雞仔嘜」， 知名機構及企業宣傳片客戶包括 HSBC（匯豐銀行）、 DBS（星展銀行）、OUHK（香港公開大學）等， 為不同客戶提供多方面不同種類拍攝方案。
              </p>
            </div>
          </div>
        </section>

        {/* 2. ANIMATIONS 專業動畫製作｜內嵌Youtube影片 */}
        <section className="mb-24">
          <div className="group relative border border-amber-900/40 rounded-2xl p-8 md:p-12 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-amber-500/5 rounded-2xl blur-3xl group-hover:bg-amber-500/10 transition-all duration-500"></div>

            <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-6 relative z-10">
              ANIMATIONS 專業動畫製作
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
              <div className="text-amber-100/80 leading-loose">
                <p>
                  近年因應市場需要，客戶對動畫設計需求大增，LOVELY TOUR為不同企業如政府資訊科技辦公室、香港地球之友、DBS 等等設計及製作動畫片。
                </p>
              </div>
              {/* Youtube嵌入，不自動播放 */}
              <div className="rounded-xl overflow-hidden">
                <iframe
                  width="100%"
                  height="315"
                  src="https://www.youtube.com/embed/JNKARY6CEWI?autoplay=0&rel=0&modestbranding=1"
                  title="動畫作品示範"
                  frameBorder="0"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. 360°VR & Matterport｜左30%圖片(100vh)，右70%文字內容 */}
        <section className="mb-12">
          {/* 右側兩欄內容 */}
          <div className="self-center group relative border border-amber-900/40 rounded-2xl p-8 md:p-12 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-200 mb-10 pb-4 border-b border-amber-800/60">
              360°VR & MATTERPORT 3D 全景技術
            </h2>

            <div className="mb-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {/* ===== 360° VR 全景拍攝 ===== */}
              <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-[30%_70%] gap-6 group relative border border-amber-900/40 rounded-2xl p-6 md:p-8 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                {/* 左邊圖片 */}
                <div className="relative min-h-[320px] md:min-h-[500px] rounded-xl overflow-hidden">
                  <Image
                    src={vrServiceImg1}
                    alt="360° VR 全景拍攝"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* 右邊文字 */}
                <div className="self-center">
                  <h3 className="text-xl font-semibold text-yellow-300 mb-5">360° VR 全景拍攝</h3>
                  <p className="text-amber-100/80 leading-loose">
                    360° VR技術使用 專業360°全景拍攝器材， 攝錄室內及室外環境， 無縫順暢地呈現當時環境實況。 室內及室外的拍攝適合 但不限於婚禮場地、 室內設計展示、戶外活動等， 甚至可以進行海底拍攝， 務求讓客戶展示更多元化場地。 觀看者可以透過VR眼鏡 甚至手機觀看360° 影片， 讓觀看者置身現場一樣， 我司更可以提供360°實景音效， 讓觀看者享受一個 更真實的體驗。
                  </p>
                </div>
              </div>

              {/* ===== Matterport 3D 立體建模 ===== */}
              <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-[30%_70%] gap-6 group relative border border-amber-900/40 rounded-2xl p-6 md:p-8 bg-black/50 backdrop-blur-sm hover:border-amber-500/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                {/* 左邊圖片 */}
                <div className="relative min-h-[320px] md:min-h-[500px] rounded-xl overflow-hidden">
                  <Image
                    src={vrServiceImg2}
                    alt="Matterport 3D 立體建模"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* 右邊文字 */}
                <div className="self-center">
                  <h3 className="text-xl font-semibold text-yellow-300 mb-5">Matterport 3D 立體建模</h3>
                  <p className="text-amber-100/80 leading-loose">
                    Matterport VR 3D 拍攝 是通過最新紅外線技術掃描 各種室內空間， 然後製成一個室內360º立體模型。 以第一身視野點擊方式 便能於立體空間中進行導賞， 猶如置身於現場實景一樣， 參觀室內不同地點。 完成品為平面圖及立體模型， 你可透過智能手機、 電腦及平板等瀏覽， 讓客戶可得到一個全新體驗。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}