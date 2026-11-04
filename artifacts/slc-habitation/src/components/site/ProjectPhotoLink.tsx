import type { ProjectPhoto } from '@/lib/project-photos';

/** Keep the real full-size href as a fallback to the shared lightbox. */
export function ProjectPhotoLink({
  photo,
  className,
  wrapperClassName,
  imageClassName,
  sizes,
}: {
  photo: ProjectPhoto;
  className: string;
  wrapperClassName: string;
  imageClassName: string;
  sizes: string;
}) {
  return (
    <a href={photo.fullSrc} className={className} data-project-photo={photo.id}>
      <div className={wrapperClassName} style={{ position: 'relative' }}>
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={sizes}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className={imageClassName}
        />
        {photo.inProgress && (
          <span style={{ position: 'absolute', left: '0.75rem', bottom: '0.75rem', padding: '0.35rem 0.6rem', background: '#191919', color: '#fff', fontSize: '0.8rem' }}>
            Travaux en cours
          </span>
        )}
      </div>
      <script
        type="application/json"
        className="w-json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            items: [{ url: photo.fullSrc, type: 'image', caption: photo.caption }],
            group: 'gallery',
          }),
        }}
      />
    </a>
  );
}
