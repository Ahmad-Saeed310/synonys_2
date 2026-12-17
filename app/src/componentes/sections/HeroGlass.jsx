import LogoFluidGlass from "../ui/carousel/SynonysGlass";
const HeroGlass = () => {
  return (
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LogoFluidGlass
    text="Look closer."
    src="/hero.jpg"
    shape="torus"
    size={260}
    refraction={1}
    dispersion={0.35}
    interaction="follow"
    frost={0}
    color="#ffffff"
    tint={0}
    reflection={1}
    shadow={0.5}
    elevation={0.4}
    smoothness={0.5}
    wobble={0.5}
    spin={0.3}
    idle
    morphOnClick
    intro
/>
</div>)
};
export default HeroGlass;