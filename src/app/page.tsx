// // app/page.tsx (Server Component)

// import Link from "next/link";
// import { PortfolioCard } from "@/components/client/PortfolioCard"; 
// import { db } from "./lib/prisma";
// import { auth } from "@/auth";

// // 1. 引入 NextAuth 的 session 獲取方法 
// // (備註：如果您使用的是 NextAuth v5，請改成 import { auth } from "@/auth")


// export default async function HomePage() {
//   // 2. 在 Server 端取得目前的登入狀態
//    const session = await auth(); // 直接呼叫 auth()

//   const isLoggedIn = !!session;


//   const publicProjects = await db.project.findMany({
//     where: { isPublicPortfolio: true },
//     include: { quotation: { where: { status: "WON" } } }, 
//     take: 10,
//   });

//     const cardProjects = publicProjects.map(project => ({
//     id: project.id,
//     title: project.title,
//     description: project.description,
//   }));

//   return (
//     <div className="min-h-screen bg-neutral-950 text-neutral-50">
//       {/* 英雄區塊 (Hero Section) */}
//       <section className="relative h-screen flex flex-col items-center justify-center">
//         <h1 className="text-6xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500">
//           YOUR CINEMA VISION
//         </h1>
//         <p className="mt-4 text-neutral-400">創造觸動人心的視覺盛宴</p>
        
//         {/* 3. 判斷是否有 session 來切換按鈕文字與樣式 */}
//         {session ? (
//           // <Link 
//           //   href="/dashboard" // 假設登入後的使用者會去 dashboard (可依您專案路徑修改)
//           //   className="mt-8 px-6 py-2 border border-amber-600 bg-amber-600/10 text-amber-500 hover:bg-amber-600 hover:text-white transition-colors rounded"
//           // >
//           //   進入您的專案控制台
//           // </Link>
//           <p></p>
//         ) : (
//           <Link 
//             href="/auth/login" 
//             className="mt-8 px-6 py-2 border border-neutral-700 hover:border-amber-500 hover:text-amber-500 transition-colors rounded"
//           >
//             客戶登入 / 註冊
//           </Link>
//         )}
//       </section>

//       {/* 作品展示區 */}
//        <section className="container mx-auto py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
//         {cardProjects.map((project) => (
//           <PortfolioCard 
//             key={project.id} 
//             project={project} 
//             isLoggedIn={isLoggedIn} // 👈 2. 將登入狀態傳給子元件
//           />
//         ))}
//       </section>
//     </div>
//   );
// }


// // app/page.tsx (Server Component)
// import Link from "next/link";
// import { PortfolioCard } from "@/components/client/PortfolioCard";

// import { db } from "./lib/prisma";
// import { auth } from "@/auth";
// import { CategorySection } from "@/components/client/CategorySection";

// export default async function HomePage() {
//   const session = await auth();
//   const isLoggedIn = !!session;

//   // 🆕 取得所有公開商品（含分類）
//   const publicProjects = await db.project.findMany({
//     where: { isPublicPortfolio: true },
//     select: {
//       id: true,
//       productName: true,
//       productDescription: true,
//       productCategory: true,
//       description: true,
//       quotation: {
//         select: { customerPrice: true, status: true },
//       },
//     },
//     orderBy: { updatedAt: "desc" },
//   });

//   // 🆕 轉換為前台顯示格式
//   const products = publicProjects.map((p) => ({
//     id: p.id,
//     productName: p.productName || p.description || "未命名商品",
//     productDescription: p.productDescription,
//     productCategory: p.productCategory || "未分類",
//     referencePrice:
//       p.quotation?.status === "WON"
//         ? Number(p.quotation.customerPrice)
//         : null,
//   }));

//   // 🆕 依分類分組
//   const categories = Array.from(
//     new Set(products.map((p) => p.productCategory))
//   ).sort();

//   const groupedProducts = categories.map((category) => ({
//     category,
//     items: products.filter((p) => p.productCategory === category),
//   }));

//   return (
//     <div className="min-h-screen bg-neutral-950 text-neutral-50">
//       {/* 英雄區塊 */}
//       <section className="relative h-screen flex flex-col items-center justify-center">
//         <h1 className="text-6xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500">
//           YOUR CINEMA VISION
//         </h1>
//         <p className="mt-4 text-neutral-400">創造觸動人心的視覺盛宴</p>

//         {session ? (
//           <p></p>
//         ) : (
//           <Link
//             href="/auth/login"
//             className="mt-8 px-6 py-2 border border-neutral-700 hover:border-amber-500 hover:text-amber-500 transition-colors rounded"
//           >
//             客戶登入 / 註冊
//           </Link>
//         )}
//       </section>

//       {/* 🆕 商品展示區 — 依分類顯示 */}
//       <section className="container mx-auto py-20 space-y-20">
//         {groupedProducts.map((group) => (
//           <CategorySection
//             key={group.category}
//             category={group.category}
//             products={group.items}
//             isLoggedIn={isLoggedIn}
//           />
//         ))}
//       </section>
//     </div>
//   );
// }




// app/page.tsx (Server Component)
import Link from "next/link";
import { PortfolioCard } from "@/components/client/PortfolioCard";

import { db } from "./lib/prisma";
import { auth } from "@/auth";
import { CategorySection } from "@/components/client/CategorySection";

export default async function HomePage() {
  const session = await auth();
  const isLoggedIn = !!session;

  // 🆕 取得所有公開商品（含分類）
  const publicProjects = await db.project.findMany({
    where: { isPublicPortfolio: true },
    select: {
      id: true,
      productName: true,
      productDescription: true,
      productCategory: true,
      description: true,
      quotation: {
        select: { customerPrice: true, status: true },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  // 🆕 轉換為前台顯示格式
  const products = publicProjects.map((p) => ({
    id: p.id,
    productName: p.productName || p.description || "未命名商品",
    productDescription: p.productDescription,
    productCategory: p.productCategory || "未分類",
    referencePrice:
      p.quotation?.status === "WON"
        ? Number(p.quotation.customerPrice)
        : null,
  }));

  // 🆕 依分類分組
  const categories = Array.from(
    new Set(products.map((p) => p.productCategory))
  ).sort();

  const groupedProducts = categories.map((category) => ({
    category,
    items: products.filter((p) => p.productCategory === category),
  }));

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 mt-7 flex justify-center">
          <iframe
            className="w-[80vw] h-[80vh]"
            src="https://www.youtube.com/embed/GH7ZuYogQjg?autoplay=1&mute=1&loop=0&rel=0&modestbranding=1"
            title="Background Video"
            frameBorder="0"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {/* 新增：公司簡介 & 作品介紹引言區塊 */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-6">
          Lo+vely Creative Production House
        </h2>
        <p className="text-neutral-300 max-w-4xl mx-auto leading-relaxed text-base md:text-lg">
          Lo+vely Creative Production House 為香港專業影視製作團隊，擁有導演、攝影、剪接、動畫設計等全流程製作人員。
          多年來為品牌、企業、公營機構打造各類影像作品，涵蓋企業宣傳片、產品廣告、旅遊節目、社交短片、動畫科普影片。
        </p>
        <p className="text-neutral-400 max-w-4xl mx-auto mt-4 leading-relaxed">
          下方精選不同類型實例影片，方便參考多元拍攝風格，協助你挑選適合品牌定位的影像方案。
        </p>
      </section>

      {/* 🆕 商品展示區 — 依分類顯示 */}
      <section className="container mx-5 py-20 space-y-20">
        {groupedProducts.map((group) => (
          <CategorySection
            key={group.category}
            category={group.category}
            products={group.items}
            isLoggedIn={isLoggedIn}
          />
        ))}
      </section>
    </div>
  );
}

