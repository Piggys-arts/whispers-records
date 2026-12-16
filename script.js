const label = window.WHISPERS,
  path = location.pathname.split("/").pop() || "index.html";
const header = document.querySelector("#site-header"),
  footer = document.querySelector("#site-footer");
if (header)
  header.innerHTML = `<a class="brand" href="index.html" aria-label="Whispers Records home"><img src="Documents/LOGO/official LOGO.jpg" alt="" /><span>WHISPERS</span><sup>®</sup></a><button class="menu-button" aria-expanded="false" aria-controls="site-nav">Menu</button><nav id="site-nav" class="site-nav" aria-label="Main navigation"><a class="${["artists.html", "artist.html"].includes(path) ? "active" : ""}" href="artists.html">Artists</a><a class="${["releases.html", "release.html"].includes(path) ? "active" : ""}" href="releases.html">Music</a><a class="${path === "studio.html" ? "active" : ""}" href="studio.html">Studio</a><a class="${path === "shop.html" ? "active" : ""}" href="shop.html">Merch</a><a class="${path === "join.html" ? "active" : ""}" href="join.html">Collaborate</a></nav>`;
if (footer)
  footer.innerHTML = `<a class="brand" href="index.html"><img src="Documents/LOGO/official LOGO.jpg" alt="" /><span>WHISPERS</span><sup>®</sup></a><div><p>Independent sound. Shared energy.</p><div class="footer-links"><a href="mailto:${label.contact.email}">${label.contact.email}</a><a href="${label.links.instagram}" target="_blank" rel="noreferrer">Instagram ↗</a><a href="${label.links.youtubeLabel}" target="_blank" rel="noreferrer">YouTube ↗</a><a href="${label.links.spotify}" target="_blank" rel="noreferrer">Spotify ↗</a></div></div><p>© <span id="year"></span> Whispers Co. Pty Ltd</p>`;
document.querySelector("#year")?.append(new Date().getFullYear());
const menuButton = document.querySelector(".menu-button"),
  navigation = document.querySelector(".site-nav");
menuButton?.addEventListener("click", () => {
  const open = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
});
function linkedNames(v) {
  return v.artists
    .map(
      (key) =>
        `<a href="artist.html?artist=${key}">${label.artists[key].name}</a>`,
    )
    .join(" · ");
}
function songCard(v) {
  return `<article class="song-card"><a class="song-art" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noreferrer"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title} video thumbnail" /><span>Play on YouTube ↗</span></a><div><p class="eyebrow">Official DJy Ma.V channel</p><h3>${v.title}</h3><p class="song-credit">${v.credit}</p><p class="song-roster">Whispers artists: ${linkedNames(v)}</p></div></article>`;
}
function featuredSongs(key) {
  return label.videos.filter((v) => v.artists.includes(key));
}
function artistProfile() {
  const key = new URLSearchParams(location.search).get("artist") || "djy-mav",
    a = label.artists[key] || label.artists["djy-mav"],
    v = document.querySelector("#artist-profile");
  if (!v) return;
  const songs = featuredSongs(key);
  document.title = `${a.name} | Whispers Records`;
  const gallery = a.gallery?.length
    ? `<section class="section artist-gallery"><p class="eyebrow">In frame</p><div>${a.gallery.map((image) => `<img src="${image}" alt="${a.name} portrait" loading="lazy" />`).join("")}</div></section>`
    : "";
  const spotlight = a.spotlight
    ? `<section class="artist-spotlight"><div><p class="eyebrow">Signature release</p><h2>${a.spotlight.name}</h2><p>${a.spotlight.credit}</p></div><a class="button button-outline-light" href="${a.spotlight.href}" target="_blank" rel="noreferrer">${a.spotlight.label || "Listen on Spotify ↗"}</a></section>`
    : "";
  v.innerHTML = `<section class="profile-hero"><div class="profile-photo"><img src="${a.image}" alt="${a.name}" /></div><div class="profile-intro"><a class="back-link" href="artists.html">← Back to roster</a><p class="eyebrow">${a.number} — ${a.role}</p><h1>${a.displayName}</h1><p class="profile-lead">${a.tagline}</p><a class="button button-primary" href="${key === "djy-mav" ? label.links.youtubeDJVideos : "releases.html"}" ${key === "djy-mav" ? 'target="_blank" rel="noreferrer"' : ""}>${key === "djy-mav" ? "Explore DJy Ma.V releases ↗" : "Explore the catalogue →"}</a></div></section><section class="profile-story section"><div><p class="eyebrow">The story</p><h2>${a.storyTitle}</h2></div><div class="story-copy"><p>${a.description}</p><dl>${a.credits.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join("")}</dl></div></section><section class="section artist-portrait"><div><p class="eyebrow">Artist portrait</p><h2>More than<br /><em>a credit.</em></h2></div><div>${a.story.map((p) => `<p>${p}</p>`).join("")}</div></section>${gallery}<section class="contribution-section section"><div><p class="eyebrow">Whispers contribution</p><h2>What they bring<br /><em>to the room.</em></h2></div><p>${a.contribution}</p></section><section class="artist-highlights section"><p class="eyebrow">The details</p><div>${a.highlights.map(([title, text], i) => `<article><span>0${i + 1}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></section>${spotlight}${songs.length ? `<section class="section artist-songs"><div class="catalogue-heading"><div><p class="eyebrow">Featured releases</p><h2>Hear ${a.name}<br /><em>on the catalogue.</em></h2></div><p>${songs.length} official channel ${songs.length === 1 ? "credit" : "credits"} linked to this profile.</p></div><div class="song-grid">${songs.map(songCard).join("")}</div></section>` : ""}<section class="profile-pullquote"><p>“${a.quote}”</p></section><section class="section next-profile"><p class="eyebrow">Discover more</p><a class="button button-outline" href="artists.html">Meet the full roster <span>→</span></a></section>`;
}
function releaseProfile() {
  const r =
      label.releases[new URLSearchParams(location.search).get("release")] ||
      label.releases["new-album"],
    v = document.querySelector("#release-profile");
  if (!v) return;
  const video = r.video && label.videos.find((item) => item.id === r.video);
  const collection = r.channelCollection
    ? `<section class="section release-track-room"><div class="catalogue-heading"><div><p class="eyebrow">Samuel EP listening room</p><h2>Listen through<br /><em>the story.</em></h2></div><p>Stream the official DJy Ma.V channel releases below. Each card opens the music directly on YouTube and links credited Whispers artists to their profiles.</p></div><div class="song-grid">${label.videos.map(songCard).join("")}</div></section>`
    : "";
  document.title = `${r.name} | Whispers Records`;
  v.innerHTML = `<section class="profile-hero release-profile"><div class="profile-photo"><img src="${r.image}" alt="${r.name} artwork" /></div><div class="profile-intro"><a class="back-link" href="releases.html">← Back to music</a><p class="eyebrow">${r.type} · ${r.status}</p><h1>${r.name}</h1><p class="profile-lead">${r.description}</p>${r.countdownDate ? `<div class="countdown compact-countdown" data-release-date="${r.countdownDate}" aria-label="Countdown to ${r.name}"><span><b data-days>--</b>Days</span><span><b data-hours>--</b>Hours</span><span><b data-minutes>--</b>Minutes</span><span><b data-seconds>--</b>Seconds</span></div>` : ""}<div class="profile-actions">${video ? `<a class="button button-primary" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noreferrer">Watch on YouTube <span>↗</span></a>` : `<a class="button button-primary" href="${label.links.youtubeDJVideos}" target="_blank" rel="noreferrer">DJy Ma.V YouTube <span>↗</span></a>`}<a class="button button-outline" href="${label.links.spotify}" target="_blank" rel="noreferrer">Open Spotify <span>↗</span></a></div></div></section><section class="section release-notes"><p class="eyebrow">Release note</p><h2>${r.note}</h2><p>${video ? `Featured voices: ${linkedNames(video)}. Explore their profiles for every connected channel release.` : "Keep an eye on the Whispers and DJy Ma.V channels for release news, visuals and streaming links."}</p></section>${collection}`;
}
function releaseCatalogue() {
  const v = document.querySelector("#release-catalogue");
  if (!v) return;
  const cards = Object.entries(label.releases)
    .map(
      ([key, r]) =>
        `<a class="release-tile ${r.isFeatured ? "featured-release" : ""}" href="release.html?release=${key}"><img src="${r.image}" alt="${r.name}" /><div><p>${r.type} · ${r.status}</p><h2>${r.name}</h2><span>Explore →</span></div></a>`,
    )
    .join("");
  v.innerHTML = `<section class="section release-gallery reveal is-visible">${cards}</section><section class="channel-catalogue"><div class="catalogue-heading section"><div><p class="eyebrow">Complete channel catalogue</p><h2>All releases on<br /><em>DJy Ma.V YouTube.</em></h2></div><div><p>Every official release currently listed on the DJy Ma.V channel, with credited Whispers artists linked back to their profiles.</p><a class="text-link" href="${label.links.youtubeDJVideos}" target="_blank" rel="noreferrer">Visit the channel ↗</a></div></div><div class="song-grid section">${label.videos.map(songCard).join("")}</div></section><section class="listen-bar"><p>Stream the Whispers sound</p><a class="button button-outline-light" href="${label.links.spotify}" target="_blank" rel="noreferrer">Spotify ↗</a><a class="button button-outline-light" href="${label.links.youtubeDJVideos}" target="_blank" rel="noreferrer">DJy Ma.V YouTube ↗</a></section>`;
}
function countdowns() {
  const blocks = document.querySelectorAll("[data-release-date]");
  if (!blocks.length) return;
  blocks.forEach((b) => {
    if (!b.querySelector("[data-seconds]"))
      b.insertAdjacentHTML(
        "beforeend",
        "<span><b data-seconds>--</b>Seconds</span>",
      );
  });
  const update = () =>
    blocks.forEach((b) => {
      const d = new Date(b.dataset.releaseDate) - Date.now(),
        days = Math.max(0, Math.floor(d / 86400000)),
        hours = Math.max(0, Math.floor((d % 86400000) / 3600000)),
        mins = Math.max(0, Math.floor((d % 3600000) / 60000)),
        secs = Math.max(0, Math.floor((d % 60000) / 1000));
      b.querySelector("[data-days]").textContent = String(days).padStart(
        2,
        "0",
      );
      b.querySelector("[data-hours]").textContent = String(hours).padStart(
        2,
        "0",
      );
      b.querySelector("[data-minutes]").textContent = String(mins).padStart(
        2,
        "0",
      );
      b.querySelector("[data-seconds]").textContent = String(secs).padStart(
        2,
        "0",
      );
    });
  update();
  setInterval(update, 1000);
}
artistProfile();
releaseProfile();
releaseCatalogue();
countdowns();
const observer = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((x) => observer.observe(x));
