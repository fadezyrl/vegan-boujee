type MediaImageProps = {
  src: string;
  ariaLabel: string;
  priority?: boolean;
  className?: string;
};

export const MediaImage = ({
  src,
  ariaLabel,
  priority = false,
  className = "media-image",
}: MediaImageProps): React.JSX.Element => {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={src}
      alt={ariaLabel}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
};
