(() => {
  const link = new URLSearchParams(location.search);
  const channel = (link.get('utm_source') ?? '').toLowerCase();
  if (!/^[a-z0-9_-]{1,32}$/.test(channel)) return;
  navigator.sendBeacon(`https://xenobox.dev/arrivals/${channel}/visit`, JSON.stringify({
    page: location.origin + location.pathname,
    medium: link.get('utm_medium'),
    campaign: link.get('utm_campaign'),
    referrer: document.referrer.split('/')[2],
  }));
})();
