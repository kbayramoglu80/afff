import test from "node:test";
import assert from "node:assert/strict";
import { injectGoogleTagManager } from "../server.js";

test("Google Tag Manager is inserted immediately after head and only once", () => {
  const html = '<!doctype html><html><head lang="tr"><title>Site</title></head><body></body></html>';
  const injected = injectGoogleTagManager(html);

  assert.match(injected, /<head lang="tr">\n<script async src="https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-WVRD3BQK"><\/script>/);
  assert.match(injected, /window\.dataLayer = window\.dataLayer \|\| \[\];/);
  assert.equal(injected.match(/GTM-WVRD3BQK/g)?.length, 1);
  assert.equal(injectGoogleTagManager(injected), injected);
});
