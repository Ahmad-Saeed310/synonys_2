import FlexCarousel from '../ui/carousel/carousel';

const Carousel = () => {

const items = [
  { src: 'postThree.png', alt: 'A chrome sculpture', title: 'Iridescence' },
  { src: 'image.png', alt: 'A figure on a white set', title: 'White Room' },
  { src: 'postTwo.png', alt: 'A clay bust in profile', title: 'Clay Study', subtitle: 'Studio 04' },
  { src: 'postFour.png', alt: 'A chrome sculpture', title: 'Iridescence' },
  { src: 'postFive.png', alt: 'A figure on a white set', title: 'White Room' },
  { src: 'postTwo.png', alt: 'A clay bust in profile', title: 'Clay Study', subtitle: 'Studio 04' }
];

return (
<div style={{ width: '100%', height: '560px', position: 'relative' }}>
  <FlexCarousel
    items={items}
    preset="liquid"
    intro="rise"
    cardHeight={0.5}
    gap={12}
    squeeze={0.2}
    focusOnClick
    captions
    fit="natural"
    radius={0}
    lensWidth={0.74}
    lensHeight={1.18}
    tilt={62}
    roundness={1}
    bend={0.34}
    reach={0.38}
    curl="twist"
    dispersion={0.45}
    liquid={0}
    followCursor={false}
    autoplay={false}
    interval={4}
    captureWheel={false}
/>
</div>
)

};
export default Carousel;