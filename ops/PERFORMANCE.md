# Performance (filled in by Charlie, read by the nightly run)

The nightly run reads this before it picks stories (skill section 1), so the more rows, the better it gets.
About 3 days after a video goes up, copy its numbers from TikTok: open the video, tap the `...` (or the views count)
then **Analytics**. One row per video. Leave a cell blank if you don't have it.

| Column | Where it is in TikTok analytics |
|---|---|
| Views | Video views |
| Avg watch (s) | Average watch time |
| Full % | Watched full video |
| Likes / Comments / Shares / Saves | the counts under the video, or Engagement in analytics |
| Follows | New followers (from this video) |
| Format | from the delivery note: `v1` = before 2026-10-27's changes, `v2` = cold open, bigger scenes, Token's take, loop |

Fill rows like: `| 2026-10-27 | qwen-phone-home | TikTok | v1 | views | avg s | full % | ... | evening slot |`.
You can also just paste the numbers to Claude in the faceless-tiktok channel and it will add the rows.

| Posted | Video (id after the date) | Platform | Format | Views | Avg watch (s) | Full % | Likes | Comments | Shares | Saves | Follows | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-09 | gemini-agent | TikTok | v1 | 198 | 8.98 | 2.9 | 5 | 0 | 0 | 3 | 2 | Morning slot; FY 89%; drop-off 0:01 |
| 2026-10-09 | sabi-cap | TikTok | v1 | 177 | 5.99 | 3.4 | 1 | 0 | 1 | 0 | 0 | Evening slot; FY 76%, Search 20%; drop-off 0:02 |
| 2026-10-10 | ai-math-flood | TikTok | v1 | 156 | 8.9 | 7.1 | 2 | 0 | 1 | 0 | 0 | Morning slot; FY 70%, Search 25%; drop-off 0:01 |
| 2026-10-10 | rogue-agents | TikTok | v1 | 202 | 13.22 | 7.6 | 5 | 1 | 0 | 1 | 2 | Evening slot; FY 96%; drop-off 0:01 |
| 2026-10-10 | nikon-ai-video | TikTok | v1 | 211 | 14.69 | 3.7 | 3 | 0 | 0 | 0 | 0 | Midday slot; Search 55%, FY 42%; drop-off 0:02 |
| 2026-10-11 | ai-brake | TikTok | v1 | 194 | 10.91 | 3.3 | 7 | 0 | 2 | 0 | 0 | Morning slot; FY 81%, Search 13%; drop-off 0:01 |
| 2026-10-11 | game-ports | TikTok | v1 | 349 | 11.05 | 4.5 | 20 | 0 | 1 | 3 | 2 | Evening slot; FY 85%, Search 14%; drop-off 0:01 |
| 2026-10-11 | chip-swap | TikTok | v1 | 159 | 7.88 | 3.1 | 1 | 0 | 0 | 0 | 0 | Midday slot; FY 79%, Search 15%; drop-off 0:02 |
| 2026-10-12 | first-jobs | TikTok | v1 | 105 | 14.79 | 4.2 | 1 | 0 | 1 | 0 | 1 | Morning slot; Search 79%, FY 19%; drop-off 0:01 |
| 2026-10-12 | yandex-datacenters | TikTok | v1 | 211 | 15.55 | 10.1 | 21 | 2 | 2 | 1 | 2 | Midday slot; FY 97%; drop-off 0:01 |
| 2026-10-12 | si-rebrand | TikTok | v1 | 56 | 16.39 | 1.8 | 3 | 0 | 0 | 1 | 0 | Evening slot; traffic n/a; drop-off 0:01 |
| 2026-10-13 | muse-wonder | TikTok | v1 | 443 | 16.21 | 6.2 | 4 | 0 | 1 | 0 | 1 | Morning slot; Search 62%, FY 37%; drop-off 0:01 |
| 2026-10-13 | chip-casino | TikTok | v1 | 111 | 4.23 | 0.9 | 1 | 0 | 0 | 0 | 0 | Midday slot; FY 90%; drop-off 0:02 |
| 2026-10-13 | self-replicate | TikTok | v1 | 633 | 26.52 | 11.5 | 25 | 2 | 6 | 9 | 8 | Evening slot; FY 70%, Search 28%; drop-off 0:01 |
| 2026-10-14 | office-bug | TikTok | v1 | 310 | 18.12 | 8.4 | 16 | 0 | 2 | 2 | 1 | Evening slot; FY 89%, Search 8%; drop-off 0:02 |
| 2026-10-15 | ai-music-label | TikTok | v1 | 259 | 16.96 | 3.8 | 1 | 0 | 1 | 1 | 0 | Midday slot; Search 51%, FY 47%; drop-off 0:01 |
| 2026-10-15 | states-sue | TikTok | v1 | 125 | 9.78 | 2.3 | 2 | 0 | 0 | 0 | 0 | Evening slot; FY 82%, Search 14%; drop-off 0:01 |
| 2026-10-26 | ai-odyssey | TikTok | v1 | 124 | 5.65 | 1.5 | 2 | 0 | 0 | 1 | 0 | Evening slot; Search 71%, FY 23%; drop-off 0:01 |
| 2026-10-27 | anthropic-ipo | TikTok | v2 | 274 | 14.47 | 9.4 | 10 | 1 | 1 | 1 | 1 | Midday slot; FY 88%, Search 8%; drop-off 0:03 |
| 2026-10-27 | qwen-phone-home | TikTok | v2 | 323 | 23.15 | 13.5 | 10 | 2 | 2 | 6 | 3 | Evening slot; FY 84%, Search 15%; drop-off 0:01 |
| 2026-10-27 | openai-proofs | TikTok | v2 | 592 | 17.3 | 10 | 9 | 3 | 0 | 2 | 1 | Morning slot; FY 73%, Search 24%; drop-off 0:01 |
| 2026-10-28 | genie-worlds | TikTok | v2 | 191 | 10.22 | 4.5 | 2 | 1 | 0 | 2 | 0 | Morning slot; FY 77%, Search 19%; drop-off 0:01 |
| 2026-10-28 | ai-run-company | TikTok | v2 | 160 | 10.23 | 3.1 | 6 | 1 | 0 | 4 | 2 | Midday slot; FY 95%; drop-off 0:01 |
| 2026-10-29 | cs-exodus | TikTok | v2 | 3389 | 21.6 | 9 | 91 | 13 | 9 | 13 | 1 | Morning slot; FY 98%; drop-off 0:01 |
| 2026-10-29 | gemini-carbon | TikTok | v2 | 880 | 13.71 | 3.7 | 22 | 5 | 0 | 4 | 4 | Midday slot; Search 62%, FY 37%; drop-off 0:01 |
| 2026-10-29 | xai-noise | TikTok | v2 | 244 | 6.31 | 1.3 | 3 | 2 | 0 | 0 | 0 | Evening slot; FY 65%, Search 33%; drop-off 0:02 |
| 2026-11-03 | token-bill | TikTok | v2 | 51 | 3.34 | 0 | 1 | 0 | 0 | 0 | 0 | Evening slot; traffic n/a; drop-off 0:01; music -12 dB |
| 2026-11-03 | grid-protectors | TikTok | v2 | 144 | 10.83 | 6.5 | 0 | 1 | 0 | 0 | 0 | Morning slot; FY 70%, Search 25%, Profile 6%; drop-off 0:01; music -12 dB |
| 2026-11-03 | anthropic-rsi | TikTok | v2 | 149 | 6.72 | 2 | 2 | 2 | 1 | 0 | 0 | Midday slot; FY 82%, Search 13%; drop-off 0:01; music -12 dB |
| 2026-11-04 | siri-apps | TikTok | v2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | Morning slot; ANOMALY: still 0 views (caption edit / review right after posting, stuck distribution); ignore for story/format decisions; music -12 dB |
| 2026-11-04 | mod-ai-labels | TikTok | v2 | 219 | 5.89 | 1.4 | 2 | 1 | 0 | 0 | 0 | Midday slot; FY 63%, Search 33%; drop-off 0:01; music -12 dB |
| 2026-11-04 | school-search | TikTok | v2 | 320 | 12.83 | 4.4 | 4 | 1 | 0 | 1 | 1 | Evening slot; FY 71%, Search 27%; drop-off 0:01; music -12 dB |
| 2026-11-05 | chatgpt-gifs | TikTok | v2 | 408 | 5.58 | 0.5 | 3 | 1 | 0 | 2 | 0 | Morning slot; Search 64%, FY 35%; drop-off 0:01; music -12 dB |
| 2026-11-05 | linux-948 | TikTok | v2 | 380 | 16.72 | 7.7 | 12 | 1 | 1 | 2 | 0 | Midday slot; FY 93%, Search 5%; drop-off 0:01; sound vol 0 |
| 2026-11-05 | uber-agents | TikTok | v2 | 245 | 15.35 | 7.7 | 5 | 1 | 0 | 1 | 0 | Evening slot; FY 82%, Search 17%; drop-off 0:01; sound vol 0 |
| 2026-11-06 | airbnb-agent | TikTok | v2 | 112 | 3.59 | 0.9 | 0 | 1 | 0 | 0 | 0 | Morning slot; FY 85%, Search 13%; drop-off 0:01; sound vol 0 |
| 2026-11-06 | muse-video | TikTok | v2 | 898 | 15.01 | 7.3 | 11 | 2 | 10 | 3 | 1 | Midday slot; FY 81%, Search 19%; drop-off 0:01; sound vol 0 |
| 2026-11-06 | claude-bank | TikTok | v2 | 205 | 6.36 | 1 | 6 | 0 | 0 | 1 | 0 | Evening slot; FY 80%, Search 18%; drop-off 0:01; sound vol 0 |
| 2026-11-07 | math-checked | TikTok | v2 | 198 | 7.88 | 2.8 | 3 | 0 | 0 | 1 | 1 | Morning slot; FY 94%, Search 5%; drop-off 0:01; sound vol 0 |
| 2026-11-07 | ai-spend-stall | TikTok | v2 | 3 | 5.53 | 0 | 0 | 1 | 0 | 0 | 0 | Midday slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; sound vol 0 |
| 2026-11-07 | artex-exposed | TikTok | v2 | 977 | 20.38 | 6.1 | 21 | 2 | 1 | 7 | 2 | Evening slot; FY 81%, Search 18%; drop-off 0:01; sound vol 0 |
| 2026-11-08 | metr-doubling | TikTok | v2 | 302 | 10.49 | 3 | 8 | 1 | 0 | 1 | 1 | Morning slot; FY 97%; drop-off 0:01; sound vol 0 |
| 2026-11-08 | rsa-cracks | TikTok | v2 | 508 | 12.41 | 5 | 6 | 1 | 0 | 2 | 0 | Midday slot; FY 83%, Search 16%; drop-off 0:01; sound vol 0 |
| 2026-11-09 | office-hiring | TikTok | v2 | 135 | 8.71 | 2.2 | 0 | 0 | 0 | 0 | 0 | Evening slot; FY 100%; drop-off 0:01; only Nov 9 post on the account (home-robot, jet-power not posted); sound vol 0 |
| 2026-11-10 | insta-effects | TikTok | v2 | 219 | 5.57 | 0.5 | 0 | 1 | 0 | 0 | 0 | Morning slot; FY 54%, Search 46%; drop-off 0:01; sound vol 0 |
| 2026-11-10 | au-ai-law | TikTok | v2 | 135 | 17.18 | 3.5 | 1 | 1 | 0 | 1 | 0 | Midday slot; FY 94%, Search 5%; drop-off 0:01; sound vol 0 |
| 2026-11-10 | apple-ai-packs | TikTok | v2 | 334 | 15.97 | 3.5 | 3 | 2 | 1 | 0 | 0 | Evening slot; FY 91%, Search 8%; drop-off 0:01; sound vol 0 |
| 2026-11-11 | claude-meetings | TikTok | v2 | 495 | 11.96 | 5.1 | 11 | 1 | 2 | 2 | 0 | Morning slot; FY 65%, Search 34%; drop-off 0:01; sound very low (vol 0 or ~-35 dB) |
| 2026-11-11 | ring-drone | TikTok | v2 | 210 | 8.76 | 2 | 3 | 0 | 1 | 0 | 0 | Midday slot; FY 71%, Search 28%; drop-off 0:01; sound very low (vol 0 or ~-35 dB) |
| 2026-11-11 | grok-links | TikTok | v2 | 235 | 8.1 | 1.8 | 3 | 1 | 1 | 3 | 0 | Evening slot; FY 92%, Search 5%; drop-off 0:01; sound very low (vol 0 or ~-35 dB) |
| 2026-11-12 | latham-ai-awards | TikTok | v2 | 174 | 6.92 | 1.2 | 0 | 1 | 0 | 1 | 0 | Morning slot; FY 86%, Search 12%; drop-off 0:01; sound ~-35 dB |
| 2026-11-12 | big-walk-ai | TikTok | v2 | 178 | 15.83 | 9.4 | 1 | 1 | 0 | 1 | 0 | Midday slot; FY 74%, Search 24%; drop-off 0:02; sound ~-35 dB |
| 2026-11-12 | united-agents | TikTok | v2 | 157 | 14.13 | 6.3 | 0 | 1 | 0 | 1 | 0 | Evening slot; FY 92%, Search 6%; drop-off 0:02; sound ~-35 dB |
| 2026-11-13 | faa-smart | TikTok | v2 | 924 | 14.94 | 6.9 | 13 | 3 | 13 | 4 | 2 | Morning slot; Search 77%, FY 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-13 | ai-freeze-suit | TikTok | v2 | 105 | 13.21 | 13.9 | 0 | 0 | 0 | 0 | 0 | Midday slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB |
| 2026-11-13 | fake-shops | TikTok | v2 | 113 | 5.68 | 7.8 | 0 | 0 | 0 | 0 | 0 | Evening slot; FY 97%; drop-off 0:02; sound ~-35 dB |
| 2026-11-14 | fed-ai-worry | TikTok | v2 | 214 | 8.38 | 3.7 | 7 | 0 | 2 | 4 | 3 | Morning slot; FY 86%, Search 13%; drop-off 0:01; sound ~-35 dB |
| 2026-11-14 | maya-rediscovery | TikTok | v2 | 234 | 14.3 | 8.2 | 3 | 1 | 0 | 2 | 0 | Midday slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB |
| 2026-11-14 | chatgpt-wallet | TikTok | v2 | 223 | 7.75 | 1.8 | 1 | 3 | 0 | 0 | 0 | Evening slot; FY 86%, Search 14%; drop-off 0:01; sound ~-35 dB |
| 2026-11-15 | anthropic-ipo-demand | TikTok | v2 | 160 | 12.34 | 3.7 | 0 | 1 | 0 | 0 | 0 | Morning slot; FY 78%, Search 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-15 | ai-exam-cheat | TikTok | v2 | 507 | 11.79 | 3.3 | 6 | 1 | 1 | 2 | 0 | Evening slot; Search 74%, FY 25%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | qwen-no-hacking | TikTok | v2 | 253 | 9.47 | 3.1 | 4 | 1 | 0 | 0 | 0 | Morning slot; FY 78%, Search 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | apple-health-ai | TikTok | v2 | 135 | 5.4 | 1.5 | 0 | 0 | 0 | 0 | 0 | Midday slot; FY 68%, Search 30%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | data-centre-march | TikTok | v2 | 114 | 5.54 | 0.9 | 2 | 0 | 0 | 0 | 0 | Evening slot; FY 90%, Search 8%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | mythos-amd | TikTok | v2 | 248 | 15.67 | 8.8 | 4 | 1 | 1 | 1 | 0 | Morning slot; FY 84%, Search 14%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | siri-limits | TikTok | v2 | 188 | 7.36 | 1.2 | 2 | 1 | 0 | 0 | 0 | Midday slot; Search 73%, FY 24%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | ca-sues-openai | TikTok | v2 | 237 | 19.72 | 5.2 | 2 | 2 | 0 | 2 | 0 | Evening slot; FY 77%, Search 18%; drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | genz-ai-friends | TikTok | v2 | 63 | 24.26 | 4.6 | 0 | 2 | 0 | 0 | 0 | Morning slot; traffic n/a (<100 views); drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | ai-war-targets | TikTok | v2 | 137 | 32.46 | 2.8 | 2 | 1 | 0 | 2 | 0 | Midday slot; FY 97%; drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | grok-bot-unasked | TikTok | v2 | 191 | 10.71 | 5.3 | 4 | 1 | 0 | 3 | 0 | Evening slot; FY 65%, Search 34%; drop-off 0:01; sound ~-35 dB |
| 2026-11-19 | gemini-two-months | TikTok | v2 | 118 | 5.47 | 2.3 | 1 | 0 | 0 | 0 | 0 | Morning slot; FY 87%, Search 12%; drop-off 0:01; sound ~-35 dB |
| 2026-11-19 | java4shell | TikTok | v2 | 284 | 16.23 | 6.9 | 5 | 1 | 1 | 2 | 1 | Evening slot; FY 66%, Search 34%; drop-off 0:01; sound ~-35 dB |
| 2026-11-20 | anthropic-debut | TikTok | v2 | 189 | 15.18 | 5.9 | 1 | 1 | 0 | 2 | 1 | Morning slot; Search 84%, FY 15%; drop-off 0:01; search: "anthropic ipo"; sound ~-35 dB |
| 2026-11-20 | muse-mixups | TikTok | v2 | 146 | 4.93 | 3.1 | 0 | 1 | 1 | 0 | 0 | Midday slot; Search 50%, FY 50%; drop-off 0:01; search: "meta"; sound ~-35 dB |
| 2026-11-20 | doritos-gun-alert | TikTok | v2 | 154 | 15.01 | 6.6 | 10 | 4 | 0 | 2 | 0 | Evening slot; FY 87%, Search 11%; drop-off 0:01; search: "doritos ai incident"; sound ~-35 dB |
| 2026-11-21 | signal-ai-block | TikTok | v2 | 198 | 12.15 | 8 | 1 | 1 | 0 | 1 | 0 | Morning slot; FY 61%, Search 38%; drop-off 0:01; search: "منع لقطات الشاشة في سيغنال"; sound ~-35 dB |
| 2026-11-21 | riemann-claude | TikTok | v2 | 1650 | 22.79 | 7.7 | 32 | 1 | 1 | 4 | 3 | Midday slot; Search 79%, FY 21%; drop-off 0:01; search: "riemann hypothesis"; sound ~-35 dB |
| 2026-11-21 | ai-canaries | TikTok | v2 | 148 | 13.8 | 8.8 | 2 | 1 | 0 | 1 | 0 | Evening slot; FY 99%; drop-off 0:01; search: "dangerous prompts a secret they dont want us to know"; sound ~-35 dB |
| 2026-11-22 | meta-net-zero | TikTok | v2 | 131 | 12.96 | 4.7 | 0 | 2 | 0 | 1 | 0 | Morning slot; FY 80%, Search 20%; drop-off 0:01; search: "2030"; sound ~-35 dB; data <1 wk old |
| 2026-11-22 | killer-robot-talks | TikTok | v2 | 114 | 8.22 | 3.1 | 2 | 1 | 0 | 2 | 0 | Midday slot; FY 98%; drop-off 0:01; search: "Ai or russia"; sound ~-35 dB; data <1 wk old |
| 2026-11-22 | ai-face-license | TikTok | v2 | 156 | 7.38 | 3.6 | 0 | 0 | 0 | 0 | 0 | Evening slot; Search 56%, FY 44%; drop-off 0:01; search: "ai drama series"; sound ~-35 dB; data <1 wk old |
| 2026-11-23 | ai-speed-limit | TikTok | v2 | 259 | 20.39 | 9.3 | 10 | 1 | 0 | 2 | 0 | Morning slot; FY 96%; drop-off 0:01; search: "Perplexity AI"; sound ~-35 dB; data <1 wk old |
| 2026-11-23 | ai-game-music | TikTok | v2 | 418 | 13.9 | 6.3 | 6 | 2 | 2 | 1 | 0 | Midday slot; FY 71%, Search 27%; drop-off 0:01; search: "the binding of isaac repentance plus"; sound ~-35 dB; data <1 wk old |
| 2026-11-23 | ai-zero-day | TikTok | v2 | 134 | 10.9 | 5.3 | 3 | 0 | 0 | 1 | 0 | Evening slot; FY 90%, Search 10%; drop-off 0:01; search: "hcker ai"; sound ~-35 dB; data <1 wk old |
| 2026-11-24 | ai-mode-wallet | TikTok | v2 | 138 | 16.92 | 3.9 | 0 | 0 | 0 | 1 | 1 | Morning slot; FY 71%, Search 28%; drop-off 0:01; search: "google wallet"; sound ~-35 dB; data <1 wk old |
| 2026-11-24 | claude-ship | TikTok | v2 | 295 | 15.76 | 4 | 12 | 0 | 1 | 2 | 0 | Midday slot; FY 81%, Search 17%; drop-off 0:01; search: "anthropic claude ship"; sound ~-35 dB; data <1 wk old |
| 2026-11-24 | grok-deepfake-suit | TikTok | v2 | 200 | 10.59 | 3.2 | 9 | 1 | 0 | 6 | 0 | Evening slot; FY 69%, Search 30%; drop-off 0:01; search: "deep fakes"; sound ~-35 dB; data <1 wk old |
| 2026-11-25 | muse-walmart | TikTok | v2 | 200 | 17.49 | 7.4 | 6 | 4 | 4 | 2 | 3 | Morning slot; FY 87%, Search 12%; drop-off 0:01; search: "Muse AI Retailer Site Purchases"; sound ~-35 dB; data <1 wk old |
| 2026-11-25 | siren-honeypot | TikTok | v2 | 145 | 19.97 | 3.7 | 2 | 0 | 0 | 0 | 0 | Midday slot; FY 69%, Search 30%; drop-off 0:01; search: "mythos ai"; sound ~-35 dB; data <1 wk old; evening tidal-ai-ban not posted |
| 2026-11-26 | talkie-pulled | TikTok | v2 | 1806 | 13.19 | 5.1 | 24 | 11 | 0 | 12 | 3 | Morning slot; Search 90%, FY 9%; drop-off 0:01; search: "talkie"; sound ~-35 dB; data <1 wk old |
| 2026-11-26 | orbit-datacenters | TikTok | v2 | 486 | 16.83 | 8.1 | 4 | 1 | 0 | 4 | 0 | Midday slot; Search 65%, FY 32%; drop-off 0:01; search: "starmind"; sound ~-35 dB; data <1 wk old |
| 2026-11-26 | ny-ai-toys | TikTok | v2 | 725 | 17.81 | 6.0 | 2 | 5 | 0 | 0 | 0 | Evening slot; Search 82%, FY 17%; drop-off 0:01; search: "chatbot toys"; sound ~-35 dB; data <1 wk old |
| 2026-11-27 | chatgpt-meter | TikTok | v2 | 457 | 22.88 | 12.9 | 9 | 3 | 0 | 4 | 0 | Morning slot; FY 89%, Search 11%; drop-off 0:01; search: "codex chatgpt"; sound ~-35 dB; data <3 days old |
| 2026-11-27 | ai-xmas-market | TikTok | v2 | 126 | 4.37 | 1.4 | 0 | 1 | 0 | 1 | 0 | Midday slot; FY 79%, Search 19%; drop-off 0:01; search: "kernow christmas market"; sound ~-35 dB; data <3 days old |
| 2026-11-27 | chat-auction | TikTok | v2 | 1234 | 13.28 | 6.7 | 8 | 2 | 2 | 5 | 0 | Evening slot; Search 88%, FY 11%; drop-off 0:01; search: "character ai data selling"; sound ~-35 dB; data <3 days old |
| 2026-11-28 | ai-at-work | TikTok | v2 | 162 | 14.09 | 3.5 | 1 | 1 | 0 | 2 | 1 | Morning slot; FY 97%; drop-off 0:01; search: "european central bank news today"; sound ~-35 dB; data <3 days old |
| 2026-11-28 | ai-shoppers | TikTok | v2 | 125 | 10.86 | 2.3 | 3 | 1 | 0 | 1 | 0 | Midday slot; FY 96%; drop-off 0:01; search: "adobe"; sound ~-35 dB; data <3 days old |
| 2026-11-28 | swiss-ai-attacks | TikTok | v2 | 199 | 15.93 | 4.9 | 10 | 1 | 0 | 1 | 0 | Evening slot; FY 92%, Search 8%; drop-off 0:01; sound ~-35 dB; data <3 days old |
| 2026-11-29 | sap-ai-cuts | TikTok | v2 | 130 | 8.22 | 2.2 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 93%, Search 7%; drop-off 0:01; sound ~-35 dB; data <3 days old; morning gta6-ai-port not posted |
| 2026-11-29 | deepseek-shutdown | TikTok | v2 | 174 | 20.45 | 12.1 | 2 | 1 | 0 | 0 | 0 | Evening slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB; data <3 days old |
| 2026-11-30 | rocket-shutdown | TikTok | v2 | 116 | 13.37 | 6.7 | 2 | 1 | 0 | 0 | 0 | Morning slot; FY 100%; drop-off 0:02; sound ~-35 dB; data ~2 hrs old |

What we're watching: v2 should raise Avg watch and Full % (cold open, loop) and Comments (Token's take +
question). Compare v1 vs v2 rows for the same slot (morning, midday, evening).

## Tik's read (2026-11-30)

Source: TikTok Studio, read 2026-11-30 ~9-10 AM CT. 101 posts, 53 followers. Account last 7 days (Studio range Nov 22-28): 8K views (+16.5%), likes 123 (+12%), comments 20 (+25%), shares 17 (-23%), profile views 32, net followers +7. Traffic: **Search 53.3% / For You 46.1%**, the second week in a row that Search led. Viewers 6.6K (+48%), 6.1K of them new. Studio again listed no account-level search queries (each one was too small), so the query notes come from each video's own page. Rows from Nov 20 on have full fresh numbers; older rows only have views, likes and comments refreshed. Nov 25 (tidal-ai-ban, evening) and Nov 29 (gta6-ai-port, morning) were never posted, so there are 19 videos for Nov 23-29.

- **Search is still where the big numbers come from, and it worked 4 times this week.** talkie-pulled got 1,806 views (90% Search, "talkie"), 24 likes, 11 comments, 12 saves and 3 follows. chat-auction got 1,234 views (88% Search, "character ai data selling"), ny-ai-toys 725 (82%, "chatbot toys"), and orbit-datacenters 486 (65%, "starmind"). Those 4 Search-led videos averaged 1,063 views; the other 15 averaged 211. Every one of them had a product or company name people were already typing, plus a consequence for ordinary users (an app pulled, chats sold, toys banned). Keep putting that exact name in the first on-screen words, the caption's first line and the cover, and post it the same day.
- **What holds best on For You: an AI acting on its own, or a change to a tool people use every day.** chatgpt-meter (22.9s avg, 12.9% full), deepseek-shutdown (20.5s, 12.1%), ai-speed-limit (20.4s, 9.3%), muse-walmart (17.5s, 7.4%, 4 shares, 3 follows) and orbit-datacenters (16.8s, 8.1%). siren-honeypot held 20.0s but only 3.7% to the end: tighten its back half, the same issue ai-war-targets had last week.
- **Skip or rework:** local stunts and survey or data stories with no one hurt. ai-xmas-market got 4.4s avg / 1.4% full (the worst of the week), sap-ai-cuts 8.2s / 2.2%, ai-shoppers 10.9s / 2.3%, ai-at-work 14.1s but 3.5% full. Lawsuit stories are mixed: grok-deepfake-suit got 10.6s, but 6 saves. By slot this week, mornings averaged 17.5s / 7.0% full / 504 views, evenings 14.8s / 6.4% / 444, and middays 12.8s / 4.0% / 246. The weak survey and data stories mostly landed at midday, so give midday a stronger story, not the leftover.
- **Hook drop-off still hasn't moved.** All 20 new videos lose most viewers at 0:01 (rocket-shutdown at 0:02, but it's only 2 hours old). The first frame and the first 3 words have to be the searched name plus the surprising fact. Don't open with context.
- **Comments are up and shares are down again.** talkie-pulled (11) and ny-ai-toys (5) led, both about kids and companion bots, so a question about the viewer's own family works. Shares were thin: only muse-walmart (4) and two others with 2. Favor stories people forward (shopping deals, kids, money, safety) and keep the either/or question about the viewer.
- **Sound test: the data is still too thin to call.** Nov 3-5 morning posts with music under the voice at -12 dB (6 usable videos) averaged 7.53s watch / 2.47% full. Posts with the trending sound at volume 0 (Nov 5 midday to Nov 10, 13 videos) averaged 11.97s / 3.94%. Since about Nov 11 the sound has been at about -35 dB (1-3%, so TikTok keeps the sound tag): 54 videos averaged 13.26s / 5.26%, or 14.86s / 5.75% for the 20 since Nov 23. Voice-dominant mixes keep beating the -12 dB group, but that group is still just 6 old videos with weak stories, and story type moves these numbers far more than the mix does. Keep the narration fully dominant; there's no new test to compare.
- **Anomalies:** siri-apps (0 views) and ai-spend-stall (3 views) are still stuck, so ignore them. Rows from Nov 27 on are under 3 days old, so re-read them next week.
