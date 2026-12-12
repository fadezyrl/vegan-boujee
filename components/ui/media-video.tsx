type MediaVideoProps = {
  src: string;
  ariaLabel: string;
  preload?: "none" | "metadata" | "auto";
  className?: string;
};

export const MediaVideo = ({
  src,
  ariaLabel,
  preload = "metadata",
  className = "media-video",
}: MediaVideoProps): React.JSX.Element => {
  return (
    <video
      className={className}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      aria-label={ariaLabel}
    />
  );
};
