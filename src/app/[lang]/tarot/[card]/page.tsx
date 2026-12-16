import { CardRoute, cardMetadata, cardParams, type CardProps } from "@/components/MeaningsRoute";

/** Significado de cada carta en los idiomas cuyo segmento es `tarot`. Todo el contenido está en `MeaningsRoute`. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cardParams("tarot");
}

export function generateMetadata(props: CardProps) {
  return cardMetadata(props);
}

export default CardRoute;
