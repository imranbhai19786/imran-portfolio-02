import { useRef } from "react";
import { sizeOf, thumb } from "../lib/work.js";

/** A picture in its own width : height, never cropped. A dropped request is tried again three times. */
export default function Pic({ item, ...rest }) {
  const [width, height] = sizeOf(item), left = useRef(3);
  const retry = (e) => {
    const img = e.currentTarget;
    if (left.current--) setTimeout(() => { img.src = `${thumb(item)}?again=${left.current}`; }, 500);
  };
  return <img width={width} height={height} alt="" decoding="async" {...rest} src={thumb(item)} onError={retry} />;
}
