import type { ComponentProps } from "react";

const C = (props: ComponentProps<"img">) => (
  <img src="/skills/c.svg" alt="" {...props} />
);

export { C };
