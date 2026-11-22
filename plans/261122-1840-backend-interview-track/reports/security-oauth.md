# security-oauth report

## phase16/oauth2-and-openid-connect.json — "OAuth 2.0 & OpenID Connect" (week 49, icon gear)

**Covers** (26 sections: 5 diagrams, 4 code, 2 callouts, 10 quiz q's, answers spread `1302130123`)
- Roles, confidential vs public clients, endpoint table (authorize/token/revoke/introspect/userinfo/jwks/discovery), scopes as a ceiling vs permissions (intersection, RAR RFC 9396).
- Why OAuth alone isn't login (token substitution), and what OIDC adds: the ID token claims (iss/sub/aud/azp/nonce/auth_time/acr/amr/hd), UserInfo, discovery, JWKS.
- Grant table with 2026 status (code+PKCE, client credentials, device flow incl. polling errors, refresh, token exchange; implicit/password removed). Grant decision flowchart.
- Code + PKCE request by request with real HTTP, a sequence diagram, code-injection rationale, PKCE downgrade.
- state/login CSRF, exact redirect matching (wildcard → subdomain takeover, prefix → open redirect), mix-up attacks with RFC 9207 `iss`, RFC 8252 native apps.
- Access vs refresh token table, rotation + family reuse detection (with a diagram and the grace-window trade-off), RFC 7009 revocation, RFC 7662 introspection + caching, logout.
- JWT vs opaque (phantom-token hybrid), RS validation checklist (typ at+jwt, aud), alg confusion, JWKS rotation order + rate-limited unknown-kid refetch.
- Browser token storage table, BFF (with a diagram), mobile storage, no tokens in URLs.
- Sign in with Google: Node `openid-client` v6 + Rails OmniAuth 2. Account linking pitfalls (email auto-link, nOAuth, `hd` claim).
- DPoP, mTLS-bound tokens, token exchange, PAR, private_key_jwt. Vulnerabilities list. Interview section (mid vs senior + a 90 s "Login with Google" answer).

**Code verified**
- PKCE/state/nonce (`node:crypto`): run with node. It reproduces the RFC 7636 Appendix B vector `E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM`.
- JWT RS validator (`node:crypto`, self-generated RSA key + JWKS): run with node. Output matches the explanation (valid accepted; wrong aud, expired, HS256-with-public-key forgery and alg none rejected).
- Express + openid-client 6.9.1: `node --check` passes. Live `discovery(accounts.google.com)` + `buildAuthorizationUrl` were run against Google, which supports S256. Checked in the installed `.d.ts`: `AuthorizationCodeGrantChecks` (pkceCodeVerifier, expectedState, expectedNonce), `tokens.claims()`, and the fetchUserInfo/refreshTokenGrant/tokenRevocation signatures. The callback path could not be run end to end (it needs a real Google client).
- Rails OmniAuth controller: `ruby -c` passes on 2.7. Rails 8 generator helpers assumed: `allow_unauthenticated_access`, `start_new_session_for`, `after_authentication_url`, `email_address`.

**Facts verified (source)**
- OAuth 2.1 is still an I-D: draft-ietf-oauth-v2-1-16 (Sep 2026). The WG page lists it as submitted to the IESG, and it is not an RFC. Its text requires exact redirect matching (loopback port exception) and PKCE MUST, and implicit/password grants are not specified. (ietf.org/archive/id/draft-ietf-oauth-v2-1-16.html, datatracker)
- RFC 9700 Security BCP, January 2025 (already cited in the existing auth chapter, consistent).
- openid-client v6 functional API, Node ≥ 20 (npm install shows 6.9.1, plus the README on jsdelivr).
- omniauth-google-oauth2 1.2.x depends on omniauth ~> 2.0. OmniAuth 2 uses a POST request phase, and omniauth-rails_csrf_protection fixes CVE-2015-9284 (rubygems, cookpad repo).
- omniauth-oauth2 has `option :pkce, false` and state via SecureRandom with a csrf_detected check (GitHub source).

**Unsure / judgement calls**
- The section count (26) is above the brief's ~18–23. The task's required topic list is long, so I chose depth over merging unrelated topics. Read time is "~30 min".
- `auth.extra.raw_info.email_verified` comes from Google's userinfo response, which the gem stores in raw_info. Not run (no Rails here).
- I kept the RFC 9700 wording "public MUST / confidential SHOULD use PKCE" and gave the 2.1 exceptions only as "narrow", because the draft text for §7.5.1 was truncated in my fetch.

**VI terms glossed (first use):** delegated authorization (ủy quyền truy cập), consent (sự đồng ý), token substitution (đánh tráo token), authorization code injection (tiêm code), algorithm confusion (nhầm lẫn thuật toán), downscoping (thu hẹp quyền), non-extractable (không xuất ra được). Title kept in English.

**Validators:** validate-content 0 errors / 0 warnings. validate-mermaid 5 diagrams, 0 failed. validate-translations vi 0 errors, 1 warning ("curriculum-titles out of sync", which is the lead's sync step, not my file).
