const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");
const path = require("node:path");

const read = (...parts) => readFileSync(path.join(__dirname, "..", ...parts), "utf8");

const settings = read("src", "SettingsScreen.js");
const developers = read("src", "developers.js");

const listed = [...developers.matchAll(/\{\s*name:\s*'([^']+)'/g)].map((match) => match[1]);

test("every team member is listed once", () => {
  assert.ok(listed.length >= 5, `expected the team, found ${listed.length}`);
  assert.equal(new Set(listed).size, listed.length, "duplicate names in DEVELOPERS");
  assert.ok(listed.every((name) => name.trim().length > 1));
});

test("the settings screen renders the credits from one source of truth", () => {
  assert.match(settings, /from '\.\/developers'/);
  assert.match(settings, /\{DEVELOPERS\.map\(\(developer, index\) => \(/);
  assert.match(settings, /About the developers/);
  assert.match(settings, /developerInitials\(developer\.name\)/);
  assert.match(settings, /key=\{developer\.name\}/);
});

test("an empty role is simply hidden instead of leaving a blank line", () => {
  assert.match(settings, /\{developer\.role \? \(/);
});

test("project details and the repository link are shown accessibly", () => {
  assert.match(settings, /accessibilityRole="link"/);
  assert.match(settings, /Linking\.openURL\(PROJECT\.repoUrl\)\.catch\(\(\) => \{\}\)/);
  assert.match(settings, /PROJECT\.stack/);
  assert.match(settings, /\$\{PROJECT\.name\} v\$\{PROJECT\.version\} · \$\{PROJECT\.course\}/);
});

test("initials take the first letter of the first two words", () => {
  const source = developers.slice(developers.indexOf("export function developerInitials"));
  assert.match(source, /\.slice\(0, 2\)/);
  assert.match(source, /part\[0\]\.toUpperCase\(\)/);
});

test("the credits icon exists in the icon set", () => {
  const icons = read("src", "AppIcon.js");
  const used = [...settings.matchAll(/<AppIcon name="([^"]+)"/g)].map((m) => m[1]);
  const registered = new Set(
    [...icons.matchAll(/^\s*(?:'([^']+)'|([A-Za-z][\w-]*)):\s*[A-Z]/gm)].map(
      (match) => match[1] || match[2],
    ),
  );
  const missing = used.filter((name) => !registered.has(name));
  assert.deepEqual(missing, [], `icon names not registered in AppIcon: ${missing.join(", ")}`);
});
