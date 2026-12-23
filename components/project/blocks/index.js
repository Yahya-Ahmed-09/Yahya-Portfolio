// Block registry: the "type" in content/projects/<slug>.json → component.
// To add a new block type, create a component here and register it below.
import TextBlock from './TextBlock';
import ImageBlock from './ImageBlock';
import GalleryBlock from './GalleryBlock';
import ListBlock from './ListBlock';
import StackBlock from './StackBlock';
import MetricsBlock from './MetricsBlock';
import QuoteBlock from './QuoteBlock';

export const BLOCKS = {
  text: TextBlock,
  image: ImageBlock,
  gallery: GalleryBlock,
  list: ListBlock,
  stack: StackBlock,
  metrics: MetricsBlock,
  quote: QuoteBlock
};
