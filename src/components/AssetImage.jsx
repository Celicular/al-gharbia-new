import { useState } from "react";
import {
  getPrimaryAssetUrl,
  isRemoteAssetUrl,
  markStorageUnavailable,
} from "../lib/assets";

export default function AssetImage({ src, alt = "", onError, ...props }) {
  const [fallbackSrc, setFallbackSrc] = useState(null);
  const currentSrc =
    fallbackSrc && fallbackSrc.original === src
      ? fallbackSrc.value
      : getPrimaryAssetUrl(src);

  const handleError = (event) => {
    if (isRemoteAssetUrl(currentSrc) && currentSrc !== src) {
      markStorageUnavailable();
      setFallbackSrc({ original: src, value: src });
      return;
    }
    if (onError) {
      onError(event);
    }
  };

  return <img src={currentSrc} alt={alt} onError={handleError} {...props} />;
}
