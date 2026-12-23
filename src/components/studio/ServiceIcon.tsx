import type { ServiceIconName } from "@/content/types";

/** Icons that sit on the services line. Each one loops gently by itself. */
export const ServiceIcon = ({ name }: { name: ServiceIconName }) => (
  <img src={`/art/icon-${name}.svg`} alt="" width={160} height={130} loading="lazy" decoding="async" />
);
