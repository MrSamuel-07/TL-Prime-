import { GOOGLE_MAPS_URL, INSTAGRAM_URL, PHONE_DISPLAY } from '../data/hvacData';

export function HowAndReviewsSection() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="rule" />
          <h2>
            Three steps back to <em>comfortable</em>
          </h2>
        </div>

        <div className="steps">
          <div className="step reveal">
            <div className="n">1</div>
            <h3>Call or text</h3>
            <p>
              Reach TL Prime at {PHONE_DISPLAY} any hour, or send the booking form below as a
              prefilled text.
            </p>
          </div>
          <div className="step reveal">
            <div className="n">2</div>
            <h3>Get a clear diagnosis</h3>
            <p>
              The system gets checked and the problem explained in plain language before work
              begins.
            </p>
          </div>
          <div className="step reveal">
            <div className="n">3</div>
            <h3>Comfort restored</h3>
            <p>
              Repair, tune-up, or replacement carried out so the house holds your comfort
              point again.
            </p>
          </div>
        </div>

        <div className="proof reveal" id="reviews">
          <div>
            <div className="big">5.0</div>
            <div className="stars" aria-label="5 out of 5 stars">
              &#9733;&#9733;&#9733;&#9733;&#9733;
            </div>
          </div>
          <div>
            <h3>Rated 5.0 across 15 Google reviews</h3>
            <p>
              That is the full, verified record for Prime Service Management on Google: every
              reviewer so far gave five stars. Read them on the listing, and check recent
              work on Instagram.
            </p>
          </div>
          <div className="links">
            <a
              className="btn ghost small"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Google reviews
            </a>
            <a
              className="btn ghost small"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              @tlprimeservice
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
