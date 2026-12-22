export default function PortraitFrame({
  imageSrc = `${import.meta.env.BASE_URL}profile.jpg`,
  imageAlt = "Portrait of K. Nithin",
}) {
  return (
    <div className="portrait-stage">
      <div className="portrait-glow" aria-hidden="true" />
      <div className="portrait-card">
        <div className="portrait-frame">
          <img
            className="portrait-photo"
            src={imageSrc}
            alt={imageAlt}
          />
        </div>
        <div className="portrait-caption">
          <i className="status-dot" aria-hidden="true" />
          <span>&lt;/&gt;</span>
          Building intelligent solutions
        </div>
      </div>
    </div>
  );
}
