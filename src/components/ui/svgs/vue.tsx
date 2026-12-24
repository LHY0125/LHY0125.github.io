import type { ComponentProps } from "react";

const Vue = (props: ComponentProps<"img">) => (
  <img src="/skills/vue.svg" alt="" {...props} />
);

export { Vue };
