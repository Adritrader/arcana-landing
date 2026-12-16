import { HubRoute, hubMetadata, hubParams, type HubProps } from "@/components/MeaningsRoute";

/** Índice de significados en los idiomas cuyo segmento es `tarocchi`. Todo el contenido está en `MeaningsRoute`. */
export const dynamicParams = false;

export function generateStaticParams() {
  return hubParams("tarocchi");
}

export function generateMetadata(props: HubProps) {
  return hubMetadata(props);
}

export default HubRoute;
