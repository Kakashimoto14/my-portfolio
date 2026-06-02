export function HeroBackground() {
  return (
    <div aria-hidden="true" className="hero-background">
      <div className="hero-background__noise" />
      <div className="hero-background__grid" />
      <div className="hero-background__spotlight" />
      <div className="hero-background__aurora hero-background__aurora--left" />
      <div className="hero-background__aurora hero-background__aurora--right" />
      <div className="hero-background__glow" />
      <div className="hero-background__line hero-background__line--left" />
      <div className="hero-background__line hero-background__line--center" />
      <div className="hero-background__line hero-background__line--right" />
    </div>
  );
}
