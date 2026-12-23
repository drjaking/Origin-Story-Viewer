module.exports = async (req, res) => {
  try {
    const response = await fetch('https://feeds.megaphone.fm/originstory', {
      headers: { 'User-Agent': 'OriginStoryViewer/1.0' }
    });

    if (!response.ok) {
      return res.status(response.status).send(`Upstream error: ${response.status}`);
    }

    const xml = await response.text();
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).send(xml);
  } catch (err) {
    return res.status(500).send('Failed to fetch RSS feed');
  }
};
