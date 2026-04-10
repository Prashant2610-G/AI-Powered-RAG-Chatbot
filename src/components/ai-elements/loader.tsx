"use client";

import { Spinner } from "@/components/ui/spinner";
import type { ComponentProps } from "react";

export const Loader = (props: ComponentProps<typeof Spinner>) => (
  <Spinner {...props} />
);

export default Loader;
