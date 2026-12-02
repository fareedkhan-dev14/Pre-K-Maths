import { AnimatedImage } from './ScrollReveal';
import learning1 from '../assets/images/learning-1.png';
import learning2 from '../assets/images/learning-2.png';
import learning3 from '../assets/images/learning-3.png';
import learning4 from '../assets/images/learning-4.png';
import learning5 from '../assets/images/learning-5.png';
import learning6 from '../assets/images/learning-6.png';
import learning7 from '../assets/images/learning-7.png';
import learning8 from '../assets/images/learning-8.png';
import learning9 from '../assets/images/learning-9.png';

const CONCEPT_ICON_MAP = {
  numbers: { src: learning1, alt: 'Numbers and Number Recognition' },
  counting: { src: learning2, alt: 'Counting to 20' },
  addition: { src: learning3, alt: 'Basic Addition' },
  subtraction: { src: learning4, alt: 'Basic Subtraction' },
  colors: { src: learning5, alt: 'Colors' },
  sorting: { src: learning6, alt: 'Sorting' },
  position: { src: learning7, alt: 'Position and Direction' },
  shapes: { src: learning8, alt: 'Shapes' },
  measurement: { src: learning9, alt: 'Measurement and Size' },
};

export default function ConceptIcon({ iconKey }) {
  const icon = CONCEPT_ICON_MAP[iconKey] || CONCEPT_ICON_MAP.measurement;

  return (
    <AnimatedImage
      src={icon.src}
      alt={icon.alt}
      className="max-w-full max-h-full w-auto h-auto object-contain"
    />
  );
}
