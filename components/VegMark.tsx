// The standard Indian veg / non-veg mark: a dot in a square, green or red.
export function VegMark({ veg }: { veg?: boolean }) {
  if (veg === undefined || veg === null) return null;
  const color = veg ? "border-green-600" : "border-red-600";
  const dot = veg ? "bg-green-600" : "bg-red-600";
  return (
    <span
      title={veg ? "Veg" : "Non-veg"}
      className={`inline-flex w-3.5 h-3.5 border-[1.5px] rounded-[3px] items-center justify-center flex-shrink-0 ${color}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
    </span>
  );
}
