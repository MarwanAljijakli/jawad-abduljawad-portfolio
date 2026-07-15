type BackgroundVideoProps = Readonly<{
  src: string;
  poster: string;
  className?: string;
  eager?: boolean;
}>;

export function BackgroundVideo({ src, poster, className = "", eager = false }: BackgroundVideoProps) {
  return (
    <div
      className={`background-media ${className}`.trim()}
      data-background-media
      data-eager={eager ? "true" : undefined}
      aria-hidden="true"
    >
      <video
        data-background-video
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        poster={poster}
        disablePictureInPicture
        tabIndex={-1}
      >
        <source data-src={src} type="video/mp4" />
      </video>
      <span className="background-media__veil" />
    </div>
  );
}
