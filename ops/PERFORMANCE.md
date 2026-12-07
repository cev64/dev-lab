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
| 2026-11-13 | faa-smart | TikTok | v2 | 936 | 14.94 | 6.9 | 13 | 3 | 13 | 4 | 2 | Morning slot; Search 77%, FY 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-13 | ai-freeze-suit | TikTok | v2 | 105 | 13.21 | 13.9 | 0 | 0 | 0 | 0 | 0 | Midday slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB |
| 2026-11-13 | fake-shops | TikTok | v2 | 113 | 5.68 | 7.8 | 0 | 0 | 0 | 0 | 0 | Evening slot; FY 97%; drop-off 0:02; sound ~-35 dB |
| 2026-11-14 | fed-ai-worry | TikTok | v2 | 214 | 8.38 | 3.7 | 7 | 0 | 2 | 4 | 3 | Morning slot; FY 86%, Search 13%; drop-off 0:01; sound ~-35 dB |
| 2026-11-14 | maya-rediscovery | TikTok | v2 | 237 | 14.3 | 8.2 | 3 | 1 | 0 | 2 | 0 | Midday slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB |
| 2026-11-14 | chatgpt-wallet | TikTok | v2 | 227 | 7.75 | 1.8 | 1 | 3 | 0 | 0 | 0 | Evening slot; FY 86%, Search 14%; drop-off 0:01; sound ~-35 dB |
| 2026-11-15 | anthropic-ipo-demand | TikTok | v2 | 160 | 12.34 | 3.7 | 0 | 1 | 0 | 0 | 0 | Morning slot; FY 78%, Search 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-15 | ai-exam-cheat | TikTok | v2 | 528 | 11.79 | 3.3 | 6 | 1 | 1 | 2 | 0 | Evening slot; Search 74%, FY 25%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | qwen-no-hacking | TikTok | v2 | 255 | 9.47 | 3.1 | 4 | 1 | 0 | 0 | 0 | Morning slot; FY 78%, Search 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | apple-health-ai | TikTok | v2 | 136 | 5.4 | 1.5 | 0 | 0 | 0 | 0 | 0 | Midday slot; FY 68%, Search 30%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | data-centre-march | TikTok | v2 | 116 | 5.54 | 0.9 | 3 | 0 | 0 | 0 | 0 | Evening slot; FY 90%, Search 8%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | mythos-amd | TikTok | v2 | 251 | 15.67 | 8.8 | 5 | 1 | 1 | 1 | 0 | Morning slot; FY 84%, Search 14%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | siri-limits | TikTok | v2 | 202 | 7.36 | 1.2 | 3 | 1 | 0 | 0 | 0 | Midday slot; Search 73%, FY 24%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | ca-sues-openai | TikTok | v2 | 237 | 19.72 | 5.2 | 2 | 2 | 0 | 2 | 0 | Evening slot; FY 77%, Search 18%; drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | genz-ai-friends | TikTok | v2 | 63 | 24.26 | 4.6 | 0 | 2 | 0 | 0 | 0 | Morning slot; traffic n/a (<100 views); drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | ai-war-targets | TikTok | v2 | 138 | 32.46 | 2.8 | 2 | 1 | 0 | 2 | 0 | Midday slot; FY 97%; drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | grok-bot-unasked | TikTok | v2 | 194 | 10.71 | 5.3 | 4 | 1 | 0 | 3 | 0 | Evening slot; FY 65%, Search 34%; drop-off 0:01; sound ~-35 dB |
| 2026-11-19 | gemini-two-months | TikTok | v2 | 126 | 5.47 | 2.3 | 1 | 0 | 0 | 0 | 0 | Morning slot; FY 87%, Search 12%; drop-off 0:01; sound ~-35 dB |
| 2026-11-19 | java4shell | TikTok | v2 | 305 | 16.23 | 6.9 | 5 | 1 | 1 | 2 | 1 | Evening slot; FY 66%, Search 34%; drop-off 0:01; sound ~-35 dB |
| 2026-11-20 | anthropic-debut | TikTok | v2 | 191 | 15.18 | 5.9 | 1 | 1 | 0 | 2 | 1 | Morning slot; Search 84%, FY 15%; drop-off 0:01; search: "anthropic ipo"; sound ~-35 dB |
| 2026-11-20 | muse-mixups | TikTok | v2 | 148 | 4.93 | 3.1 | 1 | 1 | 1 | 0 | 0 | Midday slot; Search 50%, FY 50%; drop-off 0:01; search: "meta"; sound ~-35 dB |
| 2026-11-20 | doritos-gun-alert | TikTok | v2 | 157 | 15.01 | 6.6 | 10 | 4 | 0 | 2 | 0 | Evening slot; FY 87%, Search 11%; drop-off 0:01; search: "doritos ai incident"; sound ~-35 dB |
| 2026-11-21 | signal-ai-block | TikTok | v2 | 215 | 12.15 | 8 | 2 | 1 | 0 | 1 | 0 | Morning slot; FY 61%, Search 38%; drop-off 0:01; search: "منع لقطات الشاشة في سيغنال"; sound ~-35 dB |
| 2026-11-21 | riemann-claude | TikTok | v2 | 1653 | 22.79 | 7.7 | 32 | 1 | 1 | 4 | 3 | Midday slot; Search 79%, FY 21%; drop-off 0:01; search: "riemann hypothesis"; sound ~-35 dB |
| 2026-11-21 | ai-canaries | TikTok | v2 | 149 | 13.8 | 8.8 | 2 | 1 | 0 | 1 | 0 | Evening slot; FY 99%; drop-off 0:01; search: "dangerous prompts a secret they dont want us to know"; sound ~-35 dB |
| 2026-11-22 | meta-net-zero | TikTok | v2 | 132 | 12.96 | 4.7 | 0 | 2 | 0 | 1 | 0 | Morning slot; FY 80%, Search 20%; drop-off 0:01; search: "2030"; sound ~-35 dB |
| 2026-11-22 | killer-robot-talks | TikTok | v2 | 117 | 8.22 | 3.1 | 2 | 1 | 0 | 2 | 0 | Midday slot; FY 98%; drop-off 0:01; search: "Ai or russia"; sound ~-35 dB |
| 2026-11-22 | ai-face-license | TikTok | v2 | 163 | 7.38 | 3.6 | 0 | 0 | 0 | 0 | 0 | Evening slot; Search 56%, FY 44%; drop-off 0:01; search: "ai drama series"; sound ~-35 dB |
| 2026-11-23 | ai-speed-limit | TikTok | v2 | 260 | 20.39 | 9.3 | 10 | 1 | 0 | 2 | 0 | Morning slot; FY 96%; drop-off 0:01; search: "Perplexity AI"; sound ~-35 dB |
| 2026-11-23 | ai-game-music | TikTok | v2 | 423 | 13.9 | 6.3 | 6 | 2 | 2 | 1 | 0 | Midday slot; FY 71%, Search 27%; drop-off 0:01; search: "the binding of isaac repentance plus"; sound ~-35 dB |
| 2026-11-23 | ai-zero-day | TikTok | v2 | 139 | 10.9 | 5.3 | 4 | 0 | 0 | 1 | 0 | Evening slot; FY 90%, Search 10%; drop-off 0:01; search: "hcker ai"; sound ~-35 dB |
| 2026-11-24 | ai-mode-wallet | TikTok | v2 | 148 | 16.92 | 3.9 | 1 | 0 | 0 | 1 | 1 | Morning slot; FY 71%, Search 28%; drop-off 0:01; search: "google wallet"; sound ~-35 dB |
| 2026-11-24 | claude-ship | TikTok | v2 | 300 | 15.76 | 4 | 12 | 0 | 1 | 2 | 0 | Midday slot; FY 81%, Search 17%; drop-off 0:01; search: "anthropic claude ship"; sound ~-35 dB |
| 2026-11-24 | grok-deepfake-suit | TikTok | v2 | 208 | 10.59 | 3.2 | 10 | 1 | 0 | 6 | 0 | Evening slot; FY 69%, Search 30%; drop-off 0:01; search: "deep fakes"; sound ~-35 dB |
| 2026-11-25 | muse-walmart | TikTok | v2 | 209 | 17.49 | 7.4 | 7 | 4 | 4 | 2 | 3 | Morning slot; FY 87%, Search 12%; drop-off 0:01; search: "Muse AI Retailer Site Purchases"; sound ~-35 dB |
| 2026-11-25 | siren-honeypot | TikTok | v2 | 219 | 19.97 | 3.7 | 3 | 0 | 0 | 0 | 0 | Midday slot; FY 69%, Search 30%; drop-off 0:01; search: "mythos ai"; sound ~-35 dB; evening tidal-ai-ban not posted |
| 2026-11-26 | talkie-pulled | TikTok | v2 | 2892 | 13.19 | 5.1 | 35 | 15 | 0 | 12 | 3 | Morning slot; Search 90%, FY 9%; drop-off 0:01; search: "talkie"; sound ~-35 dB |
| 2026-11-26 | orbit-datacenters | TikTok | v2 | 497 | 16.83 | 8.1 | 4 | 1 | 0 | 4 | 0 | Midday slot; Search 65%, FY 32%; drop-off 0:01; search: "starmind"; sound ~-35 dB |
| 2026-11-26 | ny-ai-toys | TikTok | v2 | 752 | 17.81 | 6.0 | 2 | 5 | 0 | 0 | 0 | Evening slot; Search 82%, FY 17%; drop-off 0:01; search: "chatbot toys"; sound ~-35 dB |
| 2026-11-27 | chatgpt-meter | TikTok | v2 | 558 | 20.17 | 13.1 | 9 | 3 | 0 | 4 | 0 | Morning slot; FY 76%, Search 24%; drop-off 0:01; search: "chatgpt usage limit"; sound ~-35 dB |
| 2026-11-27 | ai-xmas-market | TikTok | v2 | 136 | 4.23 | 2 | 0 | 1 | 0 | 1 | 0 | Midday slot; FY 76%, Search 22%; drop-off 0:01; search: "kernow christmas market"; sound ~-35 dB |
| 2026-11-27 | chat-auction | TikTok | v2 | 1976 | 10.83 | 6.1 | 12 | 3 | 3 | 6 | 0 | Evening slot; Search 92%, FY 7%; drop-off 0:01; search: "character ai data selling"; sound ~-35 dB |
| 2026-11-28 | ai-at-work | TikTok | v2 | 163 | 13.11 | 4 | 1 | 1 | 0 | 2 | 1 | Morning slot; FY 97%; drop-off 0:01; search: "whats wrong with ai"; sound ~-35 dB |
| 2026-11-28 | ai-shoppers | TikTok | v2 | 127 | 11.14 | 2.2 | 3 | 1 | 0 | 1 | 0 | Midday slot; FY 96%; drop-off 0:01; search: "adobe"; sound ~-35 dB |
| 2026-11-28 | swiss-ai-attacks | TikTok | v2 | 208 | 15.55 | 4.7 | 11 | 1 | 0 | 1 | 0 | Evening slot; FY 89%, Search 10%; drop-off 0:01; search: "Switzerland AI Agent Cyberattacks"; sound ~-35 dB |
| 2026-11-29 | sap-ai-cuts | TikTok | v2 | 150 | 8.26 | 1.9 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 79%, Search 20%; drop-off 0:01; search: "sap layoff"; sound ~-35 dB |
| 2026-11-29 | deepseek-shutdown | TikTok | v2 | 257 | 19.19 | 10.8 | 4 | 1 | 0 | 1 | 0 | Evening slot; FY 78%, Search 22%; drop-off 0:01; search: "when ai stopped playing during a safety test"; sound ~-35 dB |
| 2026-11-30 | rocket-shutdown | TikTok | v2 | 305 | 18 | 9 | 7 | 1 | 0 | 0 | 0 | Morning slot; FY 92%, Search 6%; drop-off 0:02; search: "Rocket shutting down"; sound ~-35 dB |
| 2026-11-30 | crypto-review | TikTok | v2 | 290 | 19 | 9.3 | 8 | 2 | 1 | 2 | 1 | Midday slot; FY 94%, Search 5%; drop-off 0:02; search: "Cryptography Incident Review Group Statement"; sound ~-35 dB |
| 2026-11-30 | ai-date-reports | TikTok | v2 | 229 | 21.63 | 12.6 | 3 | 3 | 0 | 0 | 0 | Evening slot; FY 90%, Search 8%; drop-off 0:01; search: "hinge"; sound ~-35 dB |
| 2026-12-01 | sketchbook-ai | TikTok | v2 | 807 | 11.79 | 4.7 | 21 | 1 | 2 | 2 | 3 | Morning slot; Search 62%, FY 37%; drop-off 0:01; search: "lukisan sketsa anonim 1808"; sound ~-35 dB |
| 2026-12-01 | google-ai-optout | TikTok | v2 | 148 | 6.13 | 1.3 | 2 | 0 | 0 | 0 | 0 | Midday slot; FY 74%, Search 25%; drop-off 0:01; search: "Google Generative AI Training Opt-Out"; sound ~-35 dB |
| 2026-12-01 | sat-breach | TikTok | v2 | 2 | 4.41 | 0 | 1 | 0 | 0 | 0 | 0 | Evening slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; traffic n/a; drop-off 0:04; sound ~-35 dB |
| 2026-12-02 | muse-charm | TikTok | v2 | 563 | 15.19 | 8.6 | 8 | 2 | 3 | 0 | 0 | Morning slot; FY 53%, Search 47%; drop-off 0:01; search: "muse charm"; sound ~-35 dB |
| 2026-12-02 | ai-lawyer-court | TikTok | v2 | 172 | 18.25 | 8.9 | 3 | 1 | 0 | 1 | 0 | Evening slot; midday ai-cheat-tests not posted; FY 82%, Search 17%; drop-off 0:01; search: "lawyer caught using ai"; sound ~-35 dB |
| 2026-12-03 | dots-plus | TikTok | v2 | 676 | 16.66 | 6.9 | 17 | 1 | 1 | 3 | 1 | Morning slot; FY 49%, Search 48%; drop-off 0:01; search: "chatgpt dots"; sound ~-35 dB |
| 2026-12-03 | insta-ai-labels | TikTok | v2 | 145 | 8.91 | 0.7 | 0 | 1 | 0 | 1 | 0 | Midday slot; evening ai-attacker not posted; Search 66%, FY 34%; drop-off 0:01; search: "Instagram AI Content Recommendations Rule"; sound ~-35 dB |
| 2026-12-04 | bitcoin-encryption | TikTok | v2 | 355 | 22.16 | 15.6 | 14 | 1 | 0 | 2 | 2 | Morning slot; FY 90%, Search 9%; drop-off 0:01; search: "ai threat to encryption systems"; sound ~-35 dB; data <3 days old |
| 2026-12-04 | doordash-ai-hack | TikTok | v2 | 129 | 23.78 | 5.7 | 5 | 1 | 0 | 1 | 0 | Midday slot; FY 85%, Search 14%; drop-off 0:01; search: "DoorDash Delivery Address Leak"; sound ~-35 dB; data <3 days old |
| 2026-12-04 | amazon-ai-toys | TikTok | v2 | 154 | 11.55 | 4.2 | 2 | 0 | 2 | 0 | 1 | Evening slot; FY 84%, Search 15%; drop-off 0:01; search: "ai childrens toys"; sound ~-35 dB; data <3 days old |
| 2026-12-05 | youtube-ai-music | TikTok | v2 | 2 | 31.93 | 0 | 0 | 1 | 0 | 0 | 0 | Midday slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; traffic n/a; drop-off 0:02; sound ~-35 dB; data <3 days old |
| 2026-12-05 | cia-ai-hack | TikTok | v2 | 223 | 12.08 | 5 | 9 | 0 | 2 | 3 | 2 | Evening slot; morning chatbot-sold not posted; FY 82%, Search 17%; drop-off 0:01; sound ~-35 dB; data <3 days old |
| 2026-12-06 | crypto-confirmed | TikTok | v2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Midday slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; traffic n/a; drop-off n/a; sound ~-35 dB; data <1 day old |
| 2026-12-06 | teen-accounts | TikTok | v2 | 183 | 11.95 | 2.6 | 4 | 2 | 0 | 0 | 0 | Evening slot; morning ai-march not posted; FY 79%, Search 21%; drop-off 0:01; sound ~-35 dB; data <1 day old |
| 2026-12-07 | detector-flag | TikTok | v2 | 86 | 6.57 | 1.6 | 3 | 0 | 0 | 0 | 1 | Morning slot; traffic n/a (<100 views); drop-off 0:01; sound ~-35 dB; data ~3 hrs old |

What we're watching: v2 should raise Avg watch and Full % (cold open, loop) and Comments (Token's take +
question). Compare v1 vs v2 rows for the same slot (morning, midday, evening).

## Tik's read (2026-12-07)

Source: TikTok Studio, read 2026-12-07 ~10-11 AM ET (Studio data last updated Dec 6). 116 posts, 68 followers. Account last 7 days: 9K views (+12.6%), likes 151 (+22.8%), comments 22 (+10%), shares 13 (-23.5%), profile views 36, net followers +10 (+42.9%). Viewers 8K (+20.8%), 7.3K new. Traffic: **Search 59.8% / For You 39.8%**, the third week in a row that Search led. Studio again listed no account-level search queries (each too small), so query notes come from each video's page. Rows from Nov 27 on have full fresh numbers; Nov 13-26 rows only have views, likes and comments refreshed. Of the 21 kit videos for Nov 30-Dec 6, 17 were posted: ai-cheat-tests (Dec 2 midday), ai-attacker (Dec 3 evening), chatbot-sold (Dec 5 morning) and ai-march (Dec 6 morning) never went up.

- **Biggest problem this week: 3 posts got stuck at 0-2 views.** sat-breach (Dec 1 evening), youtube-ai-music (Dec 5 midday) and crypto-confirmed (Dec 6 midday) never got distribution, on top of the 4 missing posts. That means 7 of 21 stories reached nobody. Ignore those 3 rows for story decisions. They aren't about the stories (College Board and YouTube are strong search names); it's a posting or review problem to watch.
- **Search still brings the reach; For You brings the watch time.** The 4 videos with 45%+ Search averaged 548 views but 13.1s / 5.2% full: sketchbook-ai 807 (62% Search), dots-plus 676 ("chatgpt dots"), muse-charm 563 ("muse charm"), insta-ai-labels 145. The 10 For You-led videos averaged 219 views but 16.5s / 7.4% full. Older Search winners kept growing: talkie-pulled is now 2,892 views and chat-auction 1,976. Keep putting a product or company name people already type (ChatGPT, Muse, Character.AI, Talkie) in the first on-screen words, the caption's first line and the cover, and post it the same day.
- **What held best: money, encryption and security stories with a clear twist, plus AI misuse that hit real people.** bitcoin-encryption got 22.2s / 15.6% full (the week's best, with 2 follows), doordash-ai-hack 23.8s, ai-date-reports 21.6s / 12.6%, crypto-review 19.0s / 9.3%, ai-lawyer-court 18.3s / 8.9% and rocket-shutdown 18.0s / 9.0%. Last week's re-reads agree: chatgpt-meter 20.2s / 13.1%, deepseek-shutdown 19.2s / 10.8%.
- **Skip or rework:** policy and settings-change explainers with no person in them. google-ai-optout got 6.1s / 1.3% full and insta-ai-labels 8.9s / 0.7% full. teen-accounts (11.95s / 2.6%) and amazon-ai-toys (11.6s / 4.2%) didn't repeat last week's kids win: both were company-policy angles (Meta removed accounts, Amazon pulled toys) and drew 2 and 0 comments. Kids stories work when a specific family or kid is affected, not when a company announces a cleanup. By slot (Nov 30-Dec 6, usable posts only): mornings averaged 541 views / 16.8s / 9.0% full, evenings 192 / 15.1s / 6.7%, middays 178 / 14.5s / 4.3%. Midday is the weak slot again, so don't give it the leftover policy story.
- **Hook drop-off still hasn't moved.** Every usable new video loses most viewers at 0:01-0:02. Open on the searched name plus the surprising fact in the first 3 words and the first frame; don't open with context.
- **Comments and shares are thin.** 16 comments and 11 shares across 14 usable videos. ai-date-reports (3) and muse-charm, crypto-review and teen-accounts (2 each) led on comments; muse-charm (3), sketchbook-ai, amazon-ai-toys and cia-ai-hack (2 each) led on shares. Keep the either/or question about the viewer's own life (their dates, their money, their kids' accounts) rather than an opinion on the company.
- **Sound test: still too thin to call, and nothing new to compare.** Nov 3-5 morning posts with music at -12 dB (6 usable videos) averaged 7.53s watch / 2.47% full. Trending sound at volume 0 (Nov 5 midday to Nov 10, 13 videos) averaged 11.97s / 3.94%. Since about Nov 11 the sound has been at about -35 dB (1-3%, so TikTok keeps the sound tag): 68 usable videos averaged 13.51s / 5.49%, and this week's 14 averaged 15.51s / 6.79%. Voice-dominant mixes keep beating the -12 dB group, but that group is still just 6 old videos with weak stories, and story type moves these numbers far more than the mix does. Keep the narration fully dominant.
- **Anomalies:** siri-apps, ai-spend-stall, sat-breach, youtube-ai-music and crypto-confirmed are stuck, so ignore them. Rows from Dec 4 on are under 3 days old (detector-flag is ~3 hours old), so re-read them next week.
