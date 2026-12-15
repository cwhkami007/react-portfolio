import React from 'react';

const PAGES = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'September 30, 2026',
  },
  terms: {
    title: 'Terms',
    updated: 'September 30, 2026',
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'September 30, 2026',
  },
};

export function legalIdFromHash(hash) {
  const id = (hash || '').replace('#', '');
  return PAGES[id] ? id : null;
}

export default function LegalPage({ id, name, email }) {
  const page = PAGES[id];

  return (
    <article className="legal">
      <p className="legal-kicker">Double Bang Designs</p>
      <h1 className="legal-title">{page.title}</h1>
      <p className="legal-updated">Updated {page.updated}</p>
      {id === 'privacy' && <Privacy name={name} email={email} />}
      {id === 'terms' && <Terms name={name} email={email} />}
      {id === 'cookies' && <Cookies email={email} />}
      <p className="legal-back">
        <a href="#top" className="legal-inline">
          Back to the portfolio
        </a>
      </p>
    </article>
  );
}

function Privacy({ name, email }) {
  return (
    <div className="legal-body">
      <p>
        This portfolio is run by {name} (Double Bang Designs). It shows creative
        work. It does not sell products, take payments, or create accounts.
      </p>
      <h2>What this site collects</h2>
      <p>
        The site does not use analytics, advertising trackers, or a contact
        form. It does not ask for your name, email, or payment details, and it
        does not sell personal information.
      </p>
      <p>
        If you choose Email, your own mail app opens a message to{' '}
        <a href={`mailto:${email}`}>{email}</a>. That message is not stored by
        this website. It is used only to reply to you.
      </p>
      <h2>Services that help show the site</h2>
      <ul>
        <li>
          Cloudinary hosts the photos, graphics, and videos. Your browser
          requests those files directly.
        </li>
        <li>
          Google Fonts supplies the typefaces. Your browser requests the font
          files from Google.
        </li>
        <li>
          YouTube hosts the Summerball documentary under the hero. The player
          uses YouTube’s privacy-enhanced embed and stays paused until you
          press play. YouTube may set cookies once playback starts.
        </li>
        <li>
          Podbean hosts the podcast players. Those players load only after you
          choose Load podcast player on the Audio page. Podbean may then set
          its own cookies.
        </li>
        <li>
          Instagram and LinkedIn open only if you follow those links. Their
          sites have their own policies.
        </li>
      </ul>
      <p>
        Those services receive the usual technical data a browser sends to load
        a file, such as an IP address. This site does not receive that log.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this notice: <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </div>
  );
}

function Terms({ name, email }) {
  return (
    <div className="legal-body">
      <p>
        This site is a portfolio for {name}, working as Double Bang Designs. It
        is here so you can look at the work and get in touch. Nothing on the
        site is an offer to sell goods.
      </p>
      <h2>The work</h2>
      <p>
        The portfolio pieces, writing, and site design are owned by {name}{' '}
        unless a credit says otherwise. Please ask before you reuse them
        commercially. Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <p>
        Names, team marks, and software logos that appear inside the work or
        the tools list belong to their own owners. Showing them here does not
        mean those owners sponsor or endorse this studio.
      </p>
      <h2>Using the site</h2>
      <p>
        Don’t misuse the site, try to break it, or present the work as your
        own. The site is provided as it is, without a promise that it will
        always be available or error-free.
      </p>
      <h2>Contact</h2>
      <p>
        {name} · Double Bang Designs · <a href={`mailto:${email}`}>{email}</a>
      </p>
    </div>
  );
}

function Cookies({ email }) {
  return (
    <div className="legal-body">
      <p>
        This site does not use analytics cookies or advertising cookies. It
        does not drop a tracking cookie when you arrive.
      </p>
      <h2>Documentary player</h2>
      <p>
        The Summerball film is embedded with YouTube’s privacy-enhanced player.
        It does not start on its own. YouTube may set cookies after you press
        play.
      </p>
      <h2>Podcast players</h2>
      <p>
        Audio episodes stay as titles until you press Load podcast player.
        That click is the consent to load Podbean. Podbean may set cookies to
        run its player. If you never press that button, the player is not
        loaded.
      </p>
      <p>
        Your choice is saved in local storage on this browser so the Audio page
        can remember it. That entry stays on your device. It is not sent to
        this studio.
      </p>
      <h2>Files the page needs</h2>
      <p>
        Images, video, and fonts are requested from Cloudinary and Google
        Fonts so the page can display. Those requests are not used by this
        site as analytics.
      </p>
      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </div>
  );
}
