"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type FlaconScene from "./FlaconScene";

/**
 * Three.js is heavy and purely decorative, so the flacon loads lazily on
 * the client instead of blocking first paint. The room gradient behind it
 * is the loading state.
 */
const LazyFlaconScene = dynamic(() => import("./FlaconScene"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="room h-full w-full" />,
});

function FlaconCanvas(props: ComponentProps<typeof FlaconScene>) {
  return <LazyFlaconScene {...props} />;
}

export default FlaconCanvas;
