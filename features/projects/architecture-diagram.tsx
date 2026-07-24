export function ArchitectureDiagram() {
  return (
    <figure>
      <div className="architecture" aria-label="Application architecture">
        <div className="architecture-node">
          <strong>Interface</strong>
          <br />
          Responsive product flows
        </div>
        <div className="architecture-node">
          <strong>Service</strong>
          <br />
          Validation and domain rules
        </div>
        <div className="architecture-node">
          <strong>Data</strong>
          <br />
          Persistent product state
        </div>
      </div>
      <figcaption className="eyebrow">
        A simplified system boundary; project-specific responsibilities are documented below.
      </figcaption>
    </figure>
  );
}
