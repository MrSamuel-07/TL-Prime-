import { INSTAGRAM_URL } from '../data/hvacData';

export function TrustStrip() {
  return (
    <div className="trust">
      <div className="wrap">
        <div>
          <b>5.0 &#9733;</b>
          <span>15 Google reviews</span>
        </div>
        <div>
          <b>24 hours</b>
          <span>Open day and night</span>
        </div>
        <div>
          <b>Gwinnett / Atlanta</b>
          <span>Metro Atlanta service area</span>
        </div>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <b>@tlprimeservice</b>
          <span>Follow the work on Instagram</span>
        </a>
      </div>
    </div>
  );
}
