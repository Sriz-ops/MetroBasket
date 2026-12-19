/* 4. FROSTED MINIMAL: clean white, hairline borders, soft elevation, no color wash */
export const theme = {
  colors: {
    background: "#f8fafc",
  },
  components: {
    productListing: {
      background: "bg-[linear-gradient(180deg,#ffffff,#f1f5f9)]",
    },
    productCard: {
      surface:
        "border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl transition-shadow duration-200 hover:shadow-lg",
      featuredLayout: "flex h-full flex-col rounded-2xl p-3",
      listingLayout: "flex h-full flex-col rounded-2xl p-2",
      imageSurface: "bg-slate-50",
    },
    productFilters: {
      surface:
        "rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-xl",
      mobileShell:
        "overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl",
    },
  },
} as const;