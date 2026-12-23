import NavMenu from "./NavMenu";

export default function StickyNav() {
  return (
         <nav className="relative z-20 flex items-center justify-between px-5 py-4 font-display text-base font-bold md:px-8 md:py-5">
        <span className="whitespace-nowrap">Kashif Ali</span>
        <NavMenu linkClass="hover:text-panel-hover" />
      </nav>
  );
}