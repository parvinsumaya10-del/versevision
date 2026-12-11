<script>
let latest;
const baseAsk = ask;
ask = async extra => {
  const id = run, d = await baseAsk(extra);
  if (!extra && id === run) latest = d;
  return d;
};

new MutationObserver(() => {
  const box = $('results');
  if (!latest || !box.querySelector('details') || $('extra')) return;
  const top = document.createElement('div');
  top.id = 'extra';
  const h = document.createElement('h3');
  h.textContent = 'Source: ' + (latest.source || 'Not identified');
  top.append(h);
  [].concat(latest.keyImages || []).slice(0, 3).forEach(async name => {
    const fig = document.createElement('figure');
    fig.style.margin = '10px 0';
    top.append(fig);
    try {
      const r = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(name));
      const d = await r.json();
      const img = new Image(), a = document.createElement('a');
      img.src = d.thumbnail.source;
      img.alt = name;
      img.style.cssText = 'width:100%;height:180px;object-fit:cover';
      a.href = d.content_urls.desktop.page;
      a.textContent = name + ' (Wikipedia)';
      a.style.color = '#b9d4f5';
      fig.append(img, a);
    } catch { fig.textContent = name + ' (no photo found)'; }
  });
  box.prepend(top);
}).observe($('results'), { childList: true });
</script>
