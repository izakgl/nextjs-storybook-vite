import { fontInter } from "./inter";

export const Fonts = () => (
  <style jsx global>{`
    :root {
      --font-inter: ${fontInter.style.fontFamily};
    }
  `}</style>
);
