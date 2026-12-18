import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';

const baseUrl = new URL(
  process.argv[2] ?? process.env.PIC_BASE_URL ?? 'https://pic.haak3.de',
);
const expectedCommit = process.argv[3] ?? process.env.PIC_EXPECTED_COMMIT ?? '';
// Ohne erwarteten Commit bleibt der Stempel unpruefbar. Bricht ab, statt
// den Smoke als bestanden zu melden.
if (!expectedCommit) {
  console.error(
    'Fehlender erwarteter Commit. Uebergib ihn als drittes Argument oder setze PIC_EXPECTED_COMMIT.',
  );
  process.exit(1);
}

const failures = [];

function check(condition, message) {
  if (condition) {
    console.log(`PASS  ${message}`);
  } else {
    failures.push(message);
    console.error(`FAIL  ${message}`);
  }
}

function request(pathname) {
  const url = new URL(pathname, baseUrl);
  // Nie reject: Netzwerkfehler werden als Ergebnis mit status 0 gemeldet,
  // damit check() sie als fehlgeschlagene Pruefung bucht statt mit einem
  // rohen Stack abzubrechen.
  return new Promise((resolve) => {
    const client = url.protocol === 'https:' ? httpsRequest : httpRequest;
    const req = client(
      url,
      {
        headers: {
          Accept: 'text/html',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
        },
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () =>
          resolve({
            status: res.statusCode ?? 0,
            headers: new Headers(res.headers),
            body: Buffer.concat(chunks).toString('utf8'),
          }),
        );
        res.on('error', (error) =>
          resolve({ status: 0, headers: new Headers(), body: '', error }),
        );
      },
    );
    // Ohne Timeout haengt der Smoke bei einem unkooperativen Host endlos.
    req.setTimeout(15000, () =>
      req.destroy(new Error('Keine Antwort nach 15 s')),
    );
    req.on('error', (error) =>
      resolve({ status: 0, headers: new Headers(), body: '', error }),
    );
    req.end();
  });
}

console.log(`Smoke-Test: ${baseUrl.origin}`);

const root = await request('/');
check(root.status === 200, 'Startseite liefert HTTP 200');
check(
  root.body.includes('PruefungsideenCreator'),
  'Startseitentitel enthaelt PruefungsideenCreator',
);
check(
  root.body.includes(`name="build-commit" content="${expectedCommit}"`),
  `Build-Commit ${expectedCommit} ist im HTML gestempelt`,
);

const expectedHeaders = {
  'content-security-policy': "default-src 'self'",
  'cross-origin-opener-policy': 'same-origin',
  'cross-origin-resource-policy': 'same-origin',
  'permissions-policy': 'camera=()',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'strict-transport-security': 'max-age=31536000',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
};

for (const [name, expectedValue] of Object.entries(expectedHeaders)) {
  const actualValue = root.headers.get(name) ?? '';
  check(actualValue.includes(expectedValue), `${name} enthaelt ${expectedValue}`);
}
check(
  (root.headers.get('content-security-policy') ?? '').includes("connect-src 'none'"),
  "content-security-policy enthaelt connect-src 'none'",
);

const routes = [
  '/hilfe',
  '/ueber',
  '/kontakt',
  '/unterstuetzung',
  '/agb',
  '/datenschutz',
  '/impressum',
];

for (const route of routes) {
  const page = await request(route);
  check(page.status === 200, `${route} liefert HTTP 200`);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} Produktionspruefung(en) fehlgeschlagen.`);
  process.exitCode = 1;
} else {
  console.log('\nAlle Produktionspruefungen bestanden.');
}
