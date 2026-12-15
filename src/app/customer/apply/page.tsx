// // app/customer/apply/page.tsx (Client Component)

// "use client";


// import { Suspense } from "react";  // ← 加入這行
// import { useSearchParams, useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import { trpc } from "../../../../trpc/client";

// type ApplicationFormData = {
//   companyName: string;
//   contactPhone: string;
//   requirements: string;
// };

// // ── 把原本的元件改名 ──
// function ApplicationFormContent() {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const referenceId = searchParams.get("referenceId");

//   // const { data: referenceData } = trpc.project.getProjectWithQuote.useQuery(
//   //   { projectId: referenceId as string },
//   //   { enabled: !!referenceId }
//   // );

// const { data: product } = trpc.project.getPublicProducts.useQuery(undefined, {
//   enabled: !!referenceId,
//   select: (products) => products.find((p) => p.id === referenceId),
// });

//   const form = useForm<ApplicationFormData>();

//   const applyMutation = trpc.customer.submitApplication.useMutation({
//     onSuccess: () => {
//       alert("申請提交成功！我們將盡快與您聯繫。");
//       form.reset();
//       router.push("/customer/profile");
//     },
//     onError: (error) => {
//       alert(`提交失敗: ${error.message}`);
//     },
//   });

//   const onSubmit = (data: ApplicationFormData) => {
//     applyMutation.mutate({
//       ...data,
//       referenceProjectId: referenceId,
//     });
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-8 bg-neutral-900 border border-neutral-800 rounded-lg">
//       <h2 className="text-2xl text-amber-500 mb-6">發起合作申請</h2>

//       {product && (
//         <div className="mb-6 p-4 bg-neutral-950 border border-neutral-700 rounded text-sm text-neutral-400">
//           <p>
//             您參考的作品：
//             <span className="text-white">{product.productName}</span>
//           </p>

//           {product.referencePrice && (
//             <p>
//               此類專案歷史預算區間：
//               <span className="text-amber-400">
//                 ${Number(product.referencePrice).toLocaleString()}
//               </span>{" "}
//               起
//             </p>
//           )}
//         </div>
//       )}

//       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
//         <input
//           {...form.register("companyName")}
//           placeholder="公司名稱 *"
//           required
//           className="w-full bg-neutral-950 border-neutral-800 text-white p-3 rounded"
//         />
//         <input
//           {...form.register("contactPhone")}
//           placeholder="聯絡電話 *"
//           required
//           className="w-full bg-neutral-950 border-neutral-800 text-white p-3 rounded"
//         />
//         <textarea
//           {...form.register("requirements")}
//           placeholder="請描述您的具體需求... *"
//           required
//           className="w-full h-32 bg-neutral-950 border-neutral-800 text-white p-3 rounded"
//         />

//         <button
//           type="submit"
//           disabled={applyMutation.isPending}
//           className={`w-full py-3 transition rounded font-medium ${
//             applyMutation.isPending
//               ? "bg-neutral-600 text-neutral-400 cursor-not-allowed"
//               : "bg-amber-600 text-white hover:bg-amber-700"
//           }`}
//         >
//           {applyMutation.isPending ? "提交中..." : "提交申請"}
//         </button>
//       </form>
//     </div>
//   );
// }

// // ── export default 用 Suspense 包裹 ──
// export default function ApplicationForm() {
//   return (
//     <Suspense
//       fallback={
//         <div className="flex items-center justify-center min-h-[400px]">
//           <div className="flex flex-col items-center gap-3">
//             <div className="w-8 h-8 border-2 border-zinc-300 border-t-amber-500 rounded-full animate-spin" />
//             <p className="text-sm text-zinc-400">載入中...</p>
//           </div>
//         </div>
//       }
//     >
//       <ApplicationFormContent />
//     </Suspense>
//   );
// }


// app/customer/apply/page.tsx (Client Component)

"use client";


import { Suspense } from "react";  // ← 加入這行
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { trpc } from "../../../../trpc/client";

type ApplicationFormData = {
  companyName: string;
  contactPhone: string;
  requirements: string;
  email: string;
};

// ── 把原本的元件改名 ──
function ApplicationFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const referenceId = searchParams.get("referenceId");

  // const { data: referenceData } = trpc.project.getProjectWithQuote.useQuery(
  //   { projectId: referenceId as string },
  //   { enabled: !!referenceId }
  // );

const { data: product } = trpc.project.getPublicProducts.useQuery(undefined, {
  enabled: !!referenceId,
  select: (products) => products.find((p) => p.id === referenceId),
});

  const form = useForm<ApplicationFormData>();

  const applyMutation = trpc.customer.submitApplication.useMutation({
    onSuccess: () => {
      alert("申請提交成功！我們將盡快與您聯繫。");
      form.reset();
      router.push("/customer/profile");
    },
    onError: (error) => {
      alert(`提交失敗: ${error.message}`);
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    applyMutation.mutate({
      ...data,
      referenceProjectId: referenceId,
    });
  };

  return (
    <div className="min-h-dvh bg-black py-16 px-6">
  <div className="max-w-2xl mx-auto">
    {/* 頁面介紹引言區域，引導客戶 */}
    <div className="text-center mb-12">
      <p className="text-amber-500 tracking-widest text-sm uppercase mb-3">GET A QUOTATION</p>
      <h1 className="text-3xl md:text-4xl font-bold text-yellow-200 mb-4">
        影像專案報價申請
      </h1>
      <p className="text-neutral-400 leading-relaxed max-w-xl mx-auto">
        不論是企業宣傳片、產品廣告、動畫製作或是360°VR全景項目，歡迎提交需求資訊。我們團隊將快速評估方案，為您提供專屬報價與拍攝建議。
      </p>
      <div className="mt-6 inline-block border border-amber-800/60 rounded-lg px-5 py-3 text-amber-300 text-sm">
        流程簡單：填寫需求 → 團隊評估 → 提供報價方案
      </div>
    </div>

    {/* 新增：報價申請後系統功能說明區塊 */}
    <div className="mb-10 p-6 border border-amber-900/40 rounded-2xl bg-neutral-900/50">
      <h3 className="text-amber-300 font-semibold mb-4">提交報價申請後，您可透過系統享有以下功能</h3>
      <ul className="space-y-3 text-neutral-300">
        <li className="flex gap-3">
          <span className="text-amber-400">01.</span>
          <span>前往<strong className="text-white">會員中心</strong>，隨時查閱專案狀態、報價詳細內容</span>
        </li>
        <li className="flex gap-3">
          <span className="text-amber-400">02.</span>
          <span>透過<strong className="text-white">訊息中心</strong>直接與專員對話，即時溝通細節</span>
        </li>
        <li className="flex gap-3">
          <span className="text-amber-400">03.</span>
          <span>確認合作後，影片初稿完成將上傳系統，可在線觀看影片版本、進行線上審核與提出修改意見</span>
        </li>
      </ul>
    </div>

    {/* 表單卡片主體 */}
    <div className="p-8 bg-neutral-900 border border-amber-900/40 rounded-2xl backdrop-blur-sm hover:border-amber-700/50 transition-all duration-500 shadow-[0_0_24px_rgba(245,158,11,0.08)]">
      <h2 className="text-xl text-amber-400 mb-6 font-semibold">填寫專案需求</h2>

      {product && (
        <div className="mb-8 p-5 bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-400">
          <p className="mb-2">
            您參考的示範作品：
            <span className="text-white ml-2">{product.productName}</span>
          </p>
          {product.referencePrice && (
            <p>
              同類型專案參考預算：
              <span className="text-amber-400 ml-2">
                ${Number(product.referencePrice).toLocaleString()}
              </span>{" "}
              起
            </p>
          )}
          <p className="mt-3 text-xs text-neutral-500">
            *最終報價會依拍攝時長、場地、人員規模、後製需求調整
          </p>
        </div>
      )}

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <input
          {...form.register("companyName")}
          placeholder="公司 / 機構名稱 *"
          required
          className="w-full bg-neutral-950 border border-neutral-800 text-white p-4 rounded-xl focus:border-amber-600 focus:outline-none transition-colors"
        />
        <input
          {...form.register("contactPhone")}
          placeholder="聯絡電話 *"
          required
          className="w-full bg-neutral-950 border border-neutral-800 text-white p-4 rounded-xl focus:border-amber-600 focus:outline-none transition-colors"
        />
        <input
          {...form.register("email")}
          type="email"
          placeholder="Email（請確認無誤，將用於接收申請確認信）*"
          required
          className="w-full bg-neutral-950 border border-neutral-800 text-white p-4 rounded-xl focus:border-amber-600 focus:outline-none transition-colors"
        />
        <textarea
          {...form.register("requirements")}
          placeholder="請詳細描述您的影像需求：用途、影片時長、風格偏好、目標時程、特別要求等... *"
          required
          className="w-full h-36 bg-neutral-950 border border-neutral-800 text-white p-4 rounded-xl focus:border-amber-600 focus:outline-none transition-colors resize-none"
        />

        <button
          type="submit"
          disabled={applyMutation.isPending}
          className={`w-full py-4 rounded-xl font-medium text-lg transition-all ${
            applyMutation.isPending
              ? "bg-neutral-700 text-neutral-400 cursor-not-allowed"
              : "bg-amber-600 text-white hover:bg-amber-500 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)]"
          }`}
        >
          {applyMutation.isPending ? "資料提交中..." : "遞交報價申請"}
        </button>
      </form>
    </div>

    {/* 底部補充說明，加強客戶信心 */}
    <div className="mt-10 text-center text-neutral-500 text-sm max-w-lg mx-auto space-y-2">
      <p>提交資料後，我們將於1–2個工作天內聯繫您進行方案溝通</p>
      <p>所有需求資訊僅用於本次報價評估，嚴格保密不會對外洩露</p>
    </div>
  </div>
</div>
  );
}

// ── export default 用 Suspense 包裹 ──
export default function ApplicationForm() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-zinc-300 border-t-amber-500 rounded-full animate-spin" />
            <p className="text-sm text-zinc-400">載入中...</p>
          </div>
        </div>
      }
    >
      <ApplicationFormContent />
    </Suspense>
  );
}
