export default function TDHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        background: "radial-gradient(ellipse at 85% 0%, #f8ca4926, transparent 55%), linear-gradient(125deg, #112239, #2b4061)",
      }}
    />
  );
}
