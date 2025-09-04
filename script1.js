function generateShortCode() {
  return Math.random().toString(36).substring(2, 8);
}

function shortenUrl() {
  const longUrl = document.getElementById("longUrl").value;
  if (!longUrl) return alert("Please enter a URL");

  const shortCode = generateShortCode();
  const shortUrl = `${location.origin}/#${shortCode}`;

  const data = {
    longUrl,
    shortCode,
    clicks: 0
  };

  localStorage.setItem(shortCode, JSON.stringify(data));
  displayShortUrl(shortUrl);
  updateAnalytics();
}

function displayShortUrl(url) {
  const div = document.getElementById("shortenedUrl");
  div.innerHTML = `Short URL: <a href="${url}" target="_blank">${url}</a>`;
}

function updateAnalytics() {
  const table = document.getElementById("analyticsTable");
  table.innerHTML = `<tr><th>Short URL</th><th>Original URL</th><th>Clicks</th></tr>`;

  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      const item = JSON.parse(localStorage.getItem(key));
      if (item && item.longUrl) {
        const row = table.insertRow();
        row.insertCell(0).innerHTML = `<a href="${location.origin}/#${item.shortCode}" target="_blank">${item.shortCode}</a>`;
        row.insertCell(1).textContent = item.longUrl;
        row.insertCell(2).textContent = item.clicks;
      }
    }
  }
}

function handleRedirect() {
  const code = location.hash.slice(1);
  if (code) {
    const item = JSON.parse(localStorage.getItem(code));
    if (item) {
      item.clicks += 1;
      localStorage.setItem(code, JSON.stringify(item));
      location.href = item.longUrl;
    }
  }
}

window.onload = () => {
  handleRedirect();
  updateAnalytics();
};