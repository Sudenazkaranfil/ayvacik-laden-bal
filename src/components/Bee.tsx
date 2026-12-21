/** Girişte süzülen küçük arı (yalnız CSS; azaltılmış harekette görünmez). */
export function Bee() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[8%] hidden h-[260px] motion-safe:block">
      <svg className="bee absolute top-0 left-0" width="34" height="26" viewBox="0 0 34 26">
        <ellipse className="wing" cx="14" cy="7" rx="6" ry="7" fill="#fffaf0" fillOpacity="0.75" />
        <ellipse className="wing" cx="21" cy="7" rx="5" ry="6" fill="#fffaf0" fillOpacity="0.6" />
        <ellipse cx="17" cy="16" rx="11" ry="7" fill="#e8b04a" />
        <path d="M13 9.5v13M18 9v14M23 10v12" stroke="#16261a" strokeWidth="2.4" />
        <circle cx="28" cy="15" r="3.6" fill="#16261a" />
        <path d="M4 16 1 16" stroke="#16261a" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
