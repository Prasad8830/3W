import './Composer.css';

export default function Composer() {
  return (
    <section className="card composer">
      <div className="composer-input">
        <div className="avatar" aria-hidden="true" />
        <input type="text" placeholder="What's happening?" />
      </div>
      <div className="composer-actions">
        <div className="composer-buttons">
          <button type="button" className="chip">
            Live video
          </button>
          <button type="button" className="chip">
            Photos
          </button>
          <button type="button" className="chip">
            Feeling
          </button>
        </div>
        <button type="button" className="primary">
          Post
        </button>
      </div>
    </section>
  );
}
