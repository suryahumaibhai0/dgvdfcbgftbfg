const express = require('express');
const cors = require('cors');
const CONFIG = require('./config');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

function cleanDomain(input) {
  return input.toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '')
    .trim();
}

function isValidDomain(domain) {
  const pattern = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return pattern.test(domain) && domain.length <= 253;
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getRandomDomains(domains, count, poolSize) {
  const pool = domains.slice(0, poolSize);
  const shuffled = shuffleArray(pool);
  const selected = shuffled.slice(0, count);
  return selected.sort();
}

app.get('/api/domains', (req, res) => {
  const { random, count, pool } = req.query;
  
  if (random === 'true') {
    const randomCount = parseInt(count) || CONFIG.display.randomDomainsCount;
    const poolSize = parseInt(pool) || CONFIG.display.randomSelectionPool;
    const domains = getRandomDomains(CONFIG.domains, randomCount, poolSize);
    return res.json({
      success: true,
      count: domains.length,
      domains
    });
  }

  res.json({
    success: true,
    count: CONFIG.domains.length,
    domains: CONFIG.domains
  });
});

app.get('/api/domains/verify/:domain', (req, res) => {
  const rawDomain = req.params.domain;
  const domain = cleanDomain(rawDomain);

  if (!isValidDomain(domain)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid domain format'
    });
  }

  const isVerified = CONFIG.domains.includes(domain);

  res.json({
    success: true,
    domain,
    verified: isVerified,
    message: isVerified ? 'Verified Official Domain' : 'This domain is not verified. Please use official domains only.'
  });
});

app.post('/api/domains/verify', (req, res) => {
  const { domain: rawDomain } = req.body;

  if (!rawDomain) {
    return res.status(400).json({
      success: false,
      error: 'Domain is required'
    });
  }

  const domain = cleanDomain(rawDomain);

  if (!isValidDomain(domain)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid domain format'
    });
  }

  const isVerified = CONFIG.domains.includes(domain);

  res.json({
    success: true,
    domain,
    verified: isVerified,
    message: isVerified ? 'Verified Official Domain' : 'This domain is not verified. Please use official domains only.'
  });
});

app.get('/api/domains/visit/:domain', (req, res) => {
  const rawDomain = req.params.domain;
  const domain = cleanDomain(rawDomain);
  const invitationCode = req.query.invitationCode || CONFIG.DEFAULT_INVITATION_CODE;

  if (!isValidDomain(domain)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid domain format'
    });
  }

  if (!CONFIG.domains.includes(domain)) {
    return res.status(404).json({
      success: false,
      error: 'Domain not found in verified list'
    });
  }

  const redirectUrl = `https://${domain}/#/register?invitationCode=${invitationCode}`;

  res.json({
    success: true,
    domain,
    invitationCode,
    redirectUrl
  });
});

app.get('/api/links', (req, res) => {
  const invitationCode = req.query.invitationCode || CONFIG.DEFAULT_INVITATION_CODE;

  res.json({
    success: true,
    links: {
      telegram: CONFIG.links.telegram,
      service: `https://${CONFIG.links.serviceUrl}/#/register?invitationCode=${invitationCode}`,
      officialWebsite: `https://${CONFIG.links.officialWebsite}/#/register?invitationCode=${invitationCode}`
    }
  });
});

app.get('/api/brand', (req, res) => {
  res.json({
    success: true,
    brand: CONFIG.brand
  });
});

app.get('/api/config', (req, res) => {
  res.json({
    success: true,
    config: {
      display: CONFIG.display,
      invitationCode: CONFIG.DEFAULT_INVITATION_CODE
    }
  });
});

app.get('/api/results', (req, res) => {
  const invitationCode = req.query.invitationCode || CONFIG.DEFAULT_INVITATION_CODE;
  const { random, count, pool } = req.query;

  let domains;
  if (random === 'true') {
    const randomCount = parseInt(count) || CONFIG.display.randomDomainsCount;
    const poolSize = parseInt(pool) || CONFIG.display.randomSelectionPool;
    domains = getRandomDomains(CONFIG.domains, randomCount, poolSize);
  } else {
    domains = CONFIG.domains;
  }

  const results = domains.map((domain, index) => ({
    id: index + 1,
    domain,
    redirectUrl: `https://${domain}/#/register?invitationCode=${invitationCode}`,
    verified: true
  }));

  res.json({
    success: true,
    brand: CONFIG.brand,
    invitationCode,
    totalDomains: CONFIG.domains.length,
    displayedCount: results.length,
    results
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`YaarWin API running on port ${PORT}`);
});
