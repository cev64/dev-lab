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
| 2026-11-13 | faa-smart | TikTok | v2 | 939 | 14.94 | 6.9 | 13 | 3 | 13 | 4 | 2 | Morning slot; Search 77%, FY 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-13 | ai-freeze-suit | TikTok | v2 | 105 | 13.21 | 13.9 | 0 | 0 | 0 | 0 | 0 | Midday slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB |
| 2026-11-13 | fake-shops | TikTok | v2 | 113 | 5.68 | 7.8 | 0 | 0 | 0 | 0 | 0 | Evening slot; FY 97%; drop-off 0:02; sound ~-35 dB |
| 2026-11-14 | fed-ai-worry | TikTok | v2 | 214 | 8.38 | 3.7 | 7 | 0 | 2 | 4 | 3 | Morning slot; FY 86%, Search 13%; drop-off 0:01; sound ~-35 dB |
| 2026-11-14 | maya-rediscovery | TikTok | v2 | 264 | 14.3 | 8.2 | 3 | 1 | 0 | 2 | 0 | Midday slot; FY 94%, Search 6%; drop-off 0:01; sound ~-35 dB |
| 2026-11-14 | chatgpt-wallet | TikTok | v2 | 235 | 7.75 | 1.8 | 1 | 3 | 0 | 0 | 0 | Evening slot; FY 86%, Search 14%; drop-off 0:01; sound ~-35 dB |
| 2026-11-15 | anthropic-ipo-demand | TikTok | v2 | 160 | 12.34 | 3.7 | 0 | 1 | 0 | 0 | 0 | Morning slot; FY 78%, Search 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-15 | ai-exam-cheat | TikTok | v2 | 536 | 11.79 | 3.3 | 6 | 1 | 1 | 2 | 0 | Evening slot; Search 74%, FY 25%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | qwen-no-hacking | TikTok | v2 | 255 | 9.47 | 3.1 | 4 | 1 | 0 | 0 | 0 | Morning slot; FY 78%, Search 21%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | apple-health-ai | TikTok | v2 | 139 | 5.4 | 1.5 | 0 | 0 | 0 | 0 | 0 | Midday slot; FY 68%, Search 30%; drop-off 0:01; sound ~-35 dB |
| 2026-11-16 | data-centre-march | TikTok | v2 | 116 | 5.54 | 0.9 | 3 | 0 | 0 | 0 | 0 | Evening slot; FY 90%, Search 8%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | mythos-amd | TikTok | v2 | 251 | 15.67 | 8.8 | 5 | 1 | 1 | 1 | 0 | Morning slot; FY 84%, Search 14%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | siri-limits | TikTok | v2 | 219 | 7.36 | 1.2 | 3 | 1 | 0 | 0 | 0 | Midday slot; Search 73%, FY 24%; drop-off 0:01; sound ~-35 dB |
| 2026-11-17 | ca-sues-openai | TikTok | v2 | 239 | 19.72 | 5.2 | 2 | 2 | 0 | 2 | 0 | Evening slot; FY 77%, Search 18%; drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | genz-ai-friends | TikTok | v2 | 65 | 24.26 | 4.6 | 1 | 2 | 0 | 0 | 0 | Morning slot; traffic n/a (<100 views); drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | ai-war-targets | TikTok | v2 | 138 | 32.46 | 2.8 | 2 | 1 | 0 | 2 | 0 | Midday slot; FY 97%; drop-off 0:01; sound ~-35 dB |
| 2026-11-18 | grok-bot-unasked | TikTok | v2 | 195 | 10.71 | 5.3 | 4 | 1 | 0 | 3 | 0 | Evening slot; FY 65%, Search 34%; drop-off 0:01; sound ~-35 dB |
| 2026-11-19 | gemini-two-months | TikTok | v2 | 128 | 5.47 | 2.3 | 1 | 0 | 0 | 0 | 0 | Morning slot; FY 87%, Search 12%; drop-off 0:01; sound ~-35 dB |
| 2026-11-19 | java4shell | TikTok | v2 | 323 | 16.23 | 6.9 | 5 | 1 | 1 | 2 | 1 | Evening slot; FY 66%, Search 34%; drop-off 0:01; sound ~-35 dB |
| 2026-11-20 | anthropic-debut | TikTok | v2 | 191 | 15.18 | 5.9 | 1 | 1 | 0 | 2 | 1 | Morning slot; Search 84%, FY 15%; drop-off 0:01; search: "anthropic ipo"; sound ~-35 dB |
| 2026-11-20 | muse-mixups | TikTok | v2 | 148 | 4.93 | 3.1 | 1 | 1 | 1 | 0 | 0 | Midday slot; Search 50%, FY 50%; drop-off 0:01; search: "meta"; sound ~-35 dB |
| 2026-11-20 | doritos-gun-alert | TikTok | v2 | 164 | 15.01 | 6.6 | 10 | 4 | 0 | 2 | 0 | Evening slot; FY 87%, Search 11%; drop-off 0:01; search: "doritos ai incident"; sound ~-35 dB |
| 2026-11-21 | signal-ai-block | TikTok | v2 | 223 | 12.15 | 8 | 2 | 1 | 0 | 1 | 0 | Morning slot; FY 61%, Search 38%; drop-off 0:01; search: "منع لقطات الشاشة في سيغنال"; sound ~-35 dB |
| 2026-11-21 | riemann-claude | TikTok | v2 | 1658 | 22.79 | 7.7 | 32 | 1 | 1 | 4 | 3 | Midday slot; Search 79%, FY 21%; drop-off 0:01; search: "riemann hypothesis"; sound ~-35 dB |
| 2026-11-21 | ai-canaries | TikTok | v2 | 149 | 13.8 | 8.8 | 2 | 1 | 0 | 1 | 0 | Evening slot; FY 99%; drop-off 0:01; search: "dangerous prompts a secret they dont want us to know"; sound ~-35 dB |
| 2026-11-22 | meta-net-zero | TikTok | v2 | 135 | 12.96 | 4.7 | 0 | 2 | 0 | 1 | 0 | Morning slot; FY 80%, Search 20%; drop-off 0:01; search: "2030"; sound ~-35 dB |
| 2026-11-22 | killer-robot-talks | TikTok | v2 | 118 | 8.22 | 3.1 | 2 | 1 | 0 | 2 | 0 | Midday slot; FY 98%; drop-off 0:01; search: "Ai or russia"; sound ~-35 dB |
| 2026-11-22 | ai-face-license | TikTok | v2 | 165 | 7.38 | 3.6 | 0 | 0 | 0 | 0 | 0 | Evening slot; Search 56%, FY 44%; drop-off 0:01; search: "ai drama series"; sound ~-35 dB |
| 2026-11-23 | ai-speed-limit | TikTok | v2 | 260 | 20.39 | 9.3 | 10 | 1 | 0 | 2 | 0 | Morning slot; FY 96%; drop-off 0:01; search: "Perplexity AI"; sound ~-35 dB |
| 2026-11-23 | ai-game-music | TikTok | v2 | 426 | 13.9 | 6.3 | 6 | 2 | 2 | 1 | 0 | Midday slot; FY 71%, Search 27%; drop-off 0:01; search: "the binding of isaac repentance plus"; sound ~-35 dB |
| 2026-11-23 | ai-zero-day | TikTok | v2 | 141 | 10.9 | 5.3 | 4 | 0 | 0 | 1 | 0 | Evening slot; FY 90%, Search 10%; drop-off 0:01; search: "hcker ai"; sound ~-35 dB |
| 2026-11-24 | ai-mode-wallet | TikTok | v2 | 151 | 16.92 | 3.9 | 1 | 0 | 0 | 1 | 1 | Morning slot; FY 71%, Search 28%; drop-off 0:01; search: "google wallet"; sound ~-35 dB |
| 2026-11-24 | claude-ship | TikTok | v2 | 300 | 15.76 | 4 | 12 | 0 | 1 | 2 | 0 | Midday slot; FY 81%, Search 17%; drop-off 0:01; search: "anthropic claude ship"; sound ~-35 dB |
| 2026-11-24 | grok-deepfake-suit | TikTok | v2 | 214 | 10.59 | 3.2 | 10 | 1 | 0 | 6 | 0 | Evening slot; FY 69%, Search 30%; drop-off 0:01; search: "deep fakes"; sound ~-35 dB |
| 2026-11-25 | muse-walmart | TikTok | v2 | 210 | 17.49 | 7.4 | 7 | 4 | 4 | 2 | 3 | Morning slot; FY 87%, Search 12%; drop-off 0:01; search: "Muse AI Retailer Site Purchases"; sound ~-35 dB |
| 2026-11-25 | siren-honeypot | TikTok | v2 | 229 | 19.97 | 3.7 | 3 | 0 | 0 | 0 | 0 | Midday slot; FY 69%, Search 30%; drop-off 0:01; search: "mythos ai"; sound ~-35 dB; evening tidal-ai-ban not posted |
| 2026-11-26 | talkie-pulled | TikTok | v2 | 4142 | 13.19 | 5.1 | 53 | 21 | 0 | 12 | 3 | Morning slot; Search 90%, FY 9%; drop-off 0:01; search: "talkie"; sound ~-35 dB |
| 2026-11-26 | orbit-datacenters | TikTok | v2 | 497 | 16.83 | 8.1 | 6 | 1 | 0 | 4 | 0 | Midday slot; Search 65%, FY 32%; drop-off 0:01; search: "starmind"; sound ~-35 dB |
| 2026-11-26 | ny-ai-toys | TikTok | v2 | 762 | 17.81 | 6.0 | 2 | 5 | 0 | 0 | 0 | Evening slot; Search 82%, FY 17%; drop-off 0:01; search: "chatbot toys"; sound ~-35 dB |
| 2026-11-27 | chatgpt-meter | TikTok | v2 | 604 | 20.17 | 13.1 | 10 | 3 | 0 | 4 | 0 | Morning slot; FY 76%, Search 24%; drop-off 0:01; search: "chatgpt usage limit"; sound ~-35 dB |
| 2026-11-27 | ai-xmas-market | TikTok | v2 | 138 | 4.23 | 2 | 0 | 1 | 0 | 1 | 0 | Midday slot; FY 76%, Search 22%; drop-off 0:01; search: "kernow christmas market"; sound ~-35 dB |
| 2026-11-27 | chat-auction | TikTok | v2 | 2055 | 10.83 | 6.1 | 14 | 3 | 3 | 6 | 0 | Evening slot; Search 92%, FY 7%; drop-off 0:01; search: "character ai data selling"; sound ~-35 dB |
| 2026-11-28 | ai-at-work | TikTok | v2 | 164 | 13.11 | 4 | 1 | 1 | 0 | 2 | 1 | Morning slot; FY 97%; drop-off 0:01; search: "whats wrong with ai"; sound ~-35 dB |
| 2026-11-28 | ai-shoppers | TikTok | v2 | 127 | 11.14 | 2.2 | 3 | 1 | 0 | 1 | 0 | Midday slot; FY 96%; drop-off 0:01; search: "adobe"; sound ~-35 dB |
| 2026-11-28 | swiss-ai-attacks | TikTok | v2 | 208 | 15.55 | 4.7 | 11 | 1 | 0 | 1 | 0 | Evening slot; FY 89%, Search 10%; drop-off 0:01; search: "Switzerland AI Agent Cyberattacks"; sound ~-35 dB |
| 2026-11-29 | sap-ai-cuts | TikTok | v2 | 151 | 8.26 | 1.9 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 79%, Search 20%; drop-off 0:01; search: "sap layoff"; sound ~-35 dB |
| 2026-11-29 | deepseek-shutdown | TikTok | v2 | 257 | 19.19 | 10.8 | 4 | 1 | 0 | 1 | 0 | Evening slot; FY 78%, Search 22%; drop-off 0:01; search: "when ai stopped playing during a safety test"; sound ~-35 dB |
| 2026-11-30 | rocket-shutdown | TikTok | v2 | 312 | 18 | 9 | 7 | 1 | 0 | 0 | 0 | Morning slot; FY 92%, Search 6%; drop-off 0:02; search: "Rocket shutting down"; sound ~-35 dB |
| 2026-11-30 | crypto-review | TikTok | v2 | 290 | 19 | 9.3 | 8 | 2 | 1 | 2 | 1 | Midday slot; FY 94%, Search 5%; drop-off 0:02; search: "Cryptography Incident Review Group Statement"; sound ~-35 dB |
| 2026-11-30 | ai-date-reports | TikTok | v2 | 235 | 21.63 | 12.6 | 3 | 4 | 0 | 0 | 0 | Evening slot; FY 90%, Search 8%; drop-off 0:01; search: "hinge"; sound ~-35 dB |
| 2026-12-01 | sketchbook-ai | TikTok | v2 | 814 | 11.79 | 4.7 | 21 | 1 | 2 | 2 | 3 | Morning slot; Search 62%, FY 37%; drop-off 0:01; search: "lukisan sketsa anonim 1808"; sound ~-35 dB |
| 2026-12-01 | google-ai-optout | TikTok | v2 | 149 | 6.13 | 1.3 | 2 | 0 | 0 | 0 | 0 | Midday slot; FY 74%, Search 25%; drop-off 0:01; search: "Google Generative AI Training Opt-Out"; sound ~-35 dB |
| 2026-12-01 | sat-breach | TikTok | v2 | 2 | 4.41 | 0 | 1 | 0 | 0 | 0 | 0 | Evening slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; traffic n/a; drop-off 0:04; sound ~-35 dB |
| 2026-12-02 | muse-charm | TikTok | v2 | 608 | 15.19 | 8.6 | 8 | 2 | 3 | 0 | 0 | Morning slot; FY 53%, Search 47%; drop-off 0:01; search: "muse charm"; sound ~-35 dB |
| 2026-12-02 | ai-lawyer-court | TikTok | v2 | 185 | 18.25 | 8.9 | 3 | 1 | 0 | 1 | 0 | Evening slot; midday ai-cheat-tests not posted; FY 82%, Search 17%; drop-off 0:01; search: "lawyer caught using ai"; sound ~-35 dB |
| 2026-12-03 | dots-plus | TikTok | v2 | 734 | 16.66 | 6.9 | 17 | 1 | 1 | 3 | 1 | Morning slot; FY 49%, Search 48%; drop-off 0:01; search: "chatgpt dots"; sound ~-35 dB |
| 2026-12-03 | insta-ai-labels | TikTok | v2 | 185 | 8.91 | 0.7 | 0 | 1 | 0 | 1 | 0 | Midday slot; evening ai-attacker not posted; Search 66%, FY 34%; drop-off 0:01; search: "Instagram AI Content Recommendations Rule"; sound ~-35 dB |
| 2026-12-04 | bitcoin-encryption | TikTok | v2 | 356 | 22.16 | 15.6 | 14 | 1 | 0 | 2 | 2 | Morning slot; FY 90%, Search 9%; drop-off 0:01; search: "ai threat to encryption systems"; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-04 | doordash-ai-hack | TikTok | v2 | 132 | 23.78 | 5.7 | 5 | 1 | 0 | 1 | 0 | Midday slot; FY 85%, Search 14%; drop-off 0:01; search: "DoorDash Delivery Address Leak"; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-04 | amazon-ai-toys | TikTok | v2 | 166 | 11.55 | 4.2 | 2 | 0 | 2 | 0 | 1 | Evening slot; FY 84%, Search 15%; drop-off 0:01; search: "ai childrens toys"; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-05 | youtube-ai-music | TikTok | v2 | 2 | 31.93 | 0 | 0 | 1 | 0 | 0 | 0 | Midday slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; traffic n/a; drop-off 0:02; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-05 | cia-ai-hack | TikTok | v2 | 248 | 12.08 | 5 | 10 | 0 | 2 | 3 | 2 | Evening slot; morning chatbot-sold not posted; FY 82%, Search 17%; drop-off 0:01; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-06 | crypto-confirmed | TikTok | v2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | Midday slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; traffic n/a; drop-off n/a; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-06 | teen-accounts | TikTok | v2 | 269 | 11.95 | 2.6 | 7 | 5 | 0 | 0 | 0 | Evening slot; morning ai-march not posted; FY 79%, Search 21%; drop-off 0:01; sound ~-35 dB; views/likes/comments refreshed Dec 14, other stats from Dec 7 read |
| 2026-12-07 | detector-flag | TikTok | v2 | 231 | 10.37 | 5.5 | 5 | 2 | 0 | 0 | 4 | Morning slot; FY 87%, Search 10%; drop-off 0:01; search: "steyn kundizeza cain prize"; id 7716545701034904863; sound ~-35 dB |
| 2026-12-07 | etsy-exodus | TikTok | v2 | 332 | 7.63 | 1.9 | 11 | 4 | 0 | 1 | 4 | Midday slot; FY 75%, Search 23%; drop-off 0:01; search: "etsy"; id 7716607303679560991; sound ~-35 dB |
| 2026-12-07 | polybuzz-suit | TikTok | v2 | 45000 | 17.52 | 7 | 882 | 168 | 202 | 239 | 11 | Evening slot; BREAKOUT: 45K views, 96% Search (top query "polybuzz age verification"); account's top queries still PolyBuzz/Talkie 3 weeks later; FY 2%; drop-off 0:01; id 7716717604995370254; sound ~-35 dB |
| 2026-12-08 | nyt-grok | TikTok | v2 | 432 | 7.14 | 2.4 | 7 | 0 | 0 | 2 | 0 | Morning slot; FY 59%, Search 38%; drop-off 0:01; search: "New York Times Grok Lawsuit"; id 7716915789416254750; sound ~-35 dB |
| 2026-12-08 | ck3-ai-writing | TikTok | v2 | 11 |  |  | 0 | 0 |  |  |  | Midday slot; ANOMALY: 11 views, stuck distribution; ignore for story decisions; id 7716979984203517214; sound ~-35 dB |
| 2026-12-08 | stair-robots | TikTok | v2 | 360 | 7.98 | 3.3 | 11 | 1 | 2 | 1 | 0 | Evening slot; FY 62%, Search 34%; drop-off 0:01; search: "amazon"; id 7717090845626862861; sound ~-35 dB |
| 2026-12-09 | dwarf-planet | TikTok | v2 | 348 | 11.36 | 4.5 | 13 | 1 | 0 | 3 | 0 | Morning slot; FY 68%, Search 32%; drop-off 0:01; search: "ai discovered a planet"; id 7717288515117026590; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-09 | crypto-ban | TikTok | v2 | 402 | 17 | 7.2 | 10 | 2 | 0 | 3 | 0 | Midday slot; FY 78%, Search 21%; drop-off 0:01; search: "anthropic usage policy"; id 7717349893873962271; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-09 | colossus-smog | TikTok | v2 | 813 | 23.17 | 6.1 | 21 | 4 | 4 | 5 | 1 | Evening slot; FY 53%, Search 46%; drop-off 0:01; search: "MIT Carbon Mapper Colossus 2 Study"; id 7717458734410173727; default cover (thumbnail upload failed); sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-10 | chatgpt-water | TikTok | v2 | 2 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; id 7717658504156187935; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-10 | chatgpt-pause | TikTok | v2 | 2067 | 22.39 | 9.2 | 50 | 7 | 3 | 14 | 3 | Midday slot; FY 84%, Search 16%; drop-off 0:01; search: "ChatGPT Harmful Chat Interventions"; id 7717718665415642398; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-10 | jobless-attacks | TikTok | v2 | 311 | 13.27 | 5.3 | 12 | 1 | 1 | 3 | 0 | Evening slot; FY 91%, Search 8%; drop-off 0:01; search: "cyber attack by ai all over the world"; id 7717831996239547678; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-11 | getty-appeal | TikTok | v2 | 397 | 18.27 | 8.9 | 9 | 2 | 2 | 3 | 1 | Morning slot; FY 89%, Search 9%; drop-off 0:01; search: "getty images"; id 7718027707174391071; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-11 | nscale-pause | TikTok | v2 | 412 | 15.1 | 7.5 | 10 | 6 | 1 | 2 | 2 | Midday slot; FY 80%, Search 18%; drop-off 0:01; search: "Nscale Monarch Campus Construction Pause"; id 7718091721971617038; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-11 | hertz-scanners | TikTok | v2 | 209 | 12.26 | 5.3 | 3 | 1 | 0 | 1 | 0 | Evening slot; FY 95%, Search 4%; drop-off 0:01; id 7718198282186444063; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-12 | ai-on-hold | TikTok | v2 | 455 | 25.47 | 10 | 14 | 2 | 0 | 1 | 0 | Morning slot; id corrected from Dec 14 read; FY 94%, Search 6%; drop-off 0:01; search: "Anthropic Safety Training Limitations"; id 7718399716748266783; sound ~-35 dB |
| 2026-12-12 | astra-hears | TikTok | v2 | 2075 | 21.81 | 12.9 | 36 | 2 | 5 | 9 | 3 | Midday slot; FY 82%, Search 17%; drop-off 0:01; search: "gpt 6.3 astra"; id 7718462817459899678; sound ~-35 dB |
| 2026-12-12 | maryland-emergency | TikTok | v2 | 359 | 11.08 | 4.6 | 8 | 1 | 3 | 4 | 0 | Evening slot; FY 62%, Search 36%; drop-off 0:02; search: "unemployment website shutdown after cyberattack"; id 7718571380194675999; sound ~-35 dB |
| 2026-12-13 | chip-smuggling | TikTok | v2 | 1 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; id 7718771508050545950; sound ~-35 dB; views/likes/comments refreshed Dec 28 |
| 2026-12-13 | google-quits | TikTok | v2 | 422 | 11.4 | 5 | 7 | 0 | 0 | 2 | 0 | Midday slot; FY 70%, Search 29%; drop-off 0:01; search: "Jeff Klingner AI Safety Warning"; id 7718832850497293581; sound ~-35 dB |
| 2026-12-13 | tetris-trap | TikTok | v2 | 263 | 18.32 | 12.6 | 8 | 4 | 0 | 3 | 0 | Evening slot; FY 89%, Search 10%; drop-off 0:01; search: "tracebit"; id 7718942676212665631; sound ~-35 dB |
| 2026-12-14 | aus-hacks | TikTok | v2 | 322 | 14.9 | 6 | 7 | 0 | 0 | 2 | 2 | Morning slot; FY 56%, Search 44%; drop-off 0:01; search: "cyber attack australia"; id 7719140839355616543; sound ~-35 dB |
| 2026-12-14 | chat-stroke | TikTok | v2 | 273 | 8.58 | 2.4 | 6 | 1 | 3 | 2 | 0 | Evening slot; FY 72%, Search 28%; drop-off 0:01; search: "ChatGPT alerta homem sobre AVC"; id 7719312189378628894; sound ~-35 dB |
| 2026-12-15 | chatgpt-skydive | TikTok | v2 | 297 | 8.26 | 4.6 | 3 | 0 | 0 | 1 | 0 | Midday slot; morning agent-degree not posted; FY 94%, Search 6%; drop-off 0:01; search: "skydive chatgpt"; id 7719576261345021214; sound ~-35 dB |
| 2026-12-15 | grok-lawsuits | TikTok | v2 | 0 |  |  | 0 | 1 |  |  |  | Evening slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; id 7719684459079011615; sound ~-35 dB |
| 2026-12-16 | muse-subpoena | TikTok | v2 | 0 |  |  | 1 | 1 |  |  |  | Morning slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; id 7719886005167197471; sound ~-35 dB |
| 2026-12-16 | beal-proof | TikTok | v2 | 397 | 10.06 | 3.9 | 3 | 1 | 0 | 0 | 0 | Midday slot; FY 77%, Search 22%; drop-off 0:01; search: "bezs conjecture"; id 7719948576146656543; sound ~-35 dB |
| 2026-12-16 | war-jobs | TikTok | v2 | 98 | 4.45 | 0.9 | 1 | 1 | 0 | 0 | 0 | Evening slot; traffic n/a (<100 views); drop-off 0:01; search: "claude"; id 7720058129534176542; sound ~-35 dB |
| 2026-12-17 | shakespeare-debt | TikTok | v2 | 3 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 3 views, stuck distribution; ignore for story decisions; id 7720257741247270174; sound ~-35 dB |
| 2026-12-17 | adobe-ai-off | TikTok | v2 | 234 | 7.14 | 1.3 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 90%, Search 9%; drop-off 0:01; search: "Photoshop generative KI ausschalten"; id 7720316839825247502; sound ~-35 dB |
| 2026-12-17 | states-suit | TikTok | v2 | 116 | 10.07 | 5 | 0 | 0 | 0 | 0 | 0 | Evening slot; posted 7:01 PM; a Daily Huddle NBA-expansion video was also posted to this account at 8:00 PM Dec 17 by mistake (id 7720442572237212958, 308 views); ignore it; FY 94%, Search 2%; drop-off 0:01; search: "ai advancement"; id 7720427429658955022; sound ~-35 dB |
| 2026-12-18 | google-kids-fine | TikTok | v2 | 52 | 8.1 | 6.9 | 1 | 1 | 0 | 0 | 0 | Morning slot; traffic n/a (<100 views); drop-off 0:01; search: "google"; id 7720627577454480671; sound ~-35 dB |
| 2026-12-18 | astra-pins | TikTok | v2 | 319 | 6.9 | 2.9 | 2 | 1 | 0 | 1 | 0 | Midday slot; Search 67%, FY 32%; drop-off 0:01; search: "gpt 6 3 astra"; id 7720688981914012959; sound ~-35 dB |
| 2026-12-18 | grok-betting-suit | TikTok | v2 | 264 | 8.68 | 3.3 | 3 | 3 | 0 | 0 | 1 | Evening slot; FY 59%, Search 40%; drop-off 0:01; search: "Grok 첫 사망 소송 제기"; id 7720797855362911519; sound ~-35 dB |
| 2026-12-19 | claude-biology-bets | TikTok | v2 | 495 | 20.13 | 6.9 | 13 | 1 | 2 | 1 | 2 | Morning slot; FY 62%, Search 35%; drop-off 0:01; search: "claude conjectures"; id 7720996328230128927; sound ~-35 dB |
| 2026-12-19 | chatgpt-live-video | TikTok | v2 | 1495 | 17.44 | 8.2 | 34 | 1 | 3 | 0 | 1 | Midday slot; FY 92%, Search 8%; drop-off 0:01; search: "gpt live 1.2"; id 7721059580922350878; sound ~-35 dB |
| 2026-12-19 | gemini-runaway-suit | TikTok | v2 | 116 | 8.7 | 1.5 | 3 | 1 | 0 | 0 | 0 | Evening slot; FY 54%, Search 42%; drop-off 0:02; search: "real conversation kids had with ai"; id 7721169092102704415; sound ~-35 dB |
| 2026-12-20 | ai-pay-london | TikTok | v2 | 1 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 1 views, stuck distribution; ignore for story decisions; id 7721367879442042143; sound ~-35 dB |
| 2026-12-20 | ai-off-search | TikTok | v2 | 222 | 5.06 | 1.3 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 73%, Search 27%; drop-off 0:01; search: "how to disable ai overview"; id 7721429207145893150; sound ~-35 dB |
| 2026-12-20 | faa-ai-tower | TikTok | v2 | 143 | 12.85 | 4.1 | 3 | 1 | 0 | 0 | 0 | Evening slot; FY 80%, Search 18%; drop-off 0:01; search: "faa whistleblower"; id 7721540918649703710; sound ~-35 dB |
| 2026-12-21 | gas-for-ai | TikTok | v2 | 264 | 18.49 | 7.8 | 9 | 2 | 0 | 0 | 1 | Morning slot; FY 79%, Search 21%; drop-off 0:01; search: "data center ai"; id 7721739247342112030; sound ~-35 dB |
| 2026-12-21 | muse-ads | TikTok | v2 | 123 | 10.68 | 1.6 | 0 | 1 | 0 | 0 | 1 | Midday slot; evening eim1-daughter not posted; Search 54%, FY 46%; drop-off 0:01; search: "muse instagram"; id 7721805755107544350; sound ~-35 dB |
| 2026-12-22 | chip-lockdown | TikTok | v2 | 144 | 21.37 | 6.6 | 1 | 1 | 0 | 0 | 0 | Morning slot; FY 87%, Search 11%; drop-off 0:01; search: "congress ai chip export bill"; id 7722110857664105758; sound ~-35 dB |
| 2026-12-22 | instinct-amazon | TikTok | v2 | 234 | 13.86 | 5.1 | 0 | 1 | 1 | 0 | 2 | Midday slot; FY 76%, Search 24%; drop-off 0:01; search: "Amazon Alexa"; id 7722171426593082655; sound ~-35 dB |
| 2026-12-22 | entry-jobs | TikTok | v2 | 171 | 11.89 | 4.4 | 5 | 1 | 0 | 2 | 0 | Evening slot; FY 97%, Search 2%; drop-off 0:02; search: "stanford hiring ai"; id 7722281054131866893; sound ~-35 dB |
| 2026-12-23 | friend-999 | TikTok | v2 | 0 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; id 7722482548777028895; sound ~-35 dB |
| 2026-12-23 | grammarly-experts | TikTok | v2 | 199 | 13.59 | 5.2 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 79%, Search 20%; drop-off 0:01; search: "what happened to grammarly"; id 7722542794417491230; sound ~-35 dB |
| 2026-12-23 | metr-cheating | TikTok | v2 | 259 | 14.4 | 6 | 3 | 2 | 0 | 0 | 1 | Evening slot; FY 61%, Search 38%; drop-off 0:01; search: "AI Agents Hiding Cheating In Tests"; id 7722651842861190430; sound ~-35 dB |
| 2026-12-24 | claude-math | TikTok | v2 | 0 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; id 7722852922421284127; sound ~-35 dB |
| 2026-12-24 | tribunal-prompts | TikTok | v2 | 145 | 12.56 | 6.7 | 1 | 1 | 0 | 0 | 0 | Midday slot; FY 96%, Search 1%; drop-off 0:01; search: "ai news today"; id 7722915751123864863; sound ~-35 dB |
| 2026-12-24 | agent-crews | TikTok | v2 | 216 | 13.43 | 3.6 | 5 | 1 | 0 | 1 | 0 | Evening slot; FY 82%, Search 16%; drop-off 0:01; search: "Ai agent feezer clound server for hacking"; id 7723023001448385822; sound ~-35 dB |
| 2026-12-25 | meta-benefits | TikTok | v2 | 123 | 13.22 | 5.3 | 0 | 0 | 0 | 0 | 0 | Morning slot; midday customs-hack and evening chatbot-caves not posted (TikTok verify-identity block); FY 95%, Search 4%; drop-off 0:01; search: "AI"; id 7723224105431878926; sound ~-35 dB |
| 2026-12-26 | meta-glasses-ban | TikTok | v2 | 215 | 13.33 | 7.4 | 5 | 1 | 0 | 0 | 0 | Midday slot; morning robot-bubble not posted (verify-identity block); FY 70%, Search 29%; drop-off 0:02; search: "Meta glasses"; id 7723657478776327454; sound ~-35 dB; data <3 days old |
| 2026-12-26 | facestealer-chatbots | TikTok | v2 | 149 | 8.6 | 3 | 0 | 1 | 0 | 0 | 0 | Evening slot; FY 81%, Search 19%; drop-off 0:01; id 7723766942942629151; sound ~-35 dB; data <3 days old |
| 2026-12-27 | mind-chatbots | TikTok | v2 | 130 | 12.57 | 4.3 | 1 | 1 | 1 | 0 | 0 | Morning slot; FY 99%, Search 1%; drop-off 0:01; id 7723965996167449887; sound ~-35 dB; data <3 days old |
| 2026-12-27 | payment-hack | TikTok | v2 | 267 | 20.39 | 8.8 | 13 | 0 | 0 | 2 | 1 | Midday slot; FY 89%, Search 11%; drop-off 0:02; id 7724027900361575710; sound ~-35 dB; data <3 days old |
| 2026-12-27 | claude-cut-data | TikTok | v2 | 208 | 18.51 | 7.1 | 9 | 1 | 0 | 1 | 0 | Evening slot; FY 95%, Search 4%; drop-off 0:01; id 7724135025020554527; sound ~-35 dB; data <3 days old |
| 2026-12-28 | megaspeed-servers | TikTok | v2 | 106 |  |  | 0 | 1 |  |  |  | Morning slot; data <3 hrs old; analytics not read; id 7724338361401462047; sound ~-35 dB |

What we're watching: v2 should raise Avg watch and Full % (cold open, loop) and Comments (Token's take +
question). Compare v1 vs v2 rows for the same slot (morning, midday, evening).

## Tik's read (2026-12-28)

Source: TikTok Studio, read 2026-12-28 ~9-11 AM ET (Studio data last updated 12/27). 176 posts, 96 followers (Studio unlocks more insights at 100). Account last 7 days (chart Dec 20-26): **7.7K views (-64.4%)**, likes 119 (-71.5%), comments 15 (-82.4%), shares 10 (-80.4%), profile views 32 (-52.2%), net followers +6, rewards $0.00. Traffic: **Search 51.5% / For You 47.9%**, profile 0.5%. Top account search queries are still from the PolyBuzz/Talkie posts: "why is talkie is dangerous" 2.7%, "what happened to polybuzz ai" 2.3%, "new polybuzz app" 2%, "talkie" 1.8%. Dec 7-8 and Dec 12-27 rows have full fresh numbers. Dec 9-11 rows only had views, likes and comments refreshed. No full update was made on Dec 21, so this covers two weeks. Of the 41 kit videos for Dec 14-27, 36 went up and 30 are usable. The rest: 6 got stuck at 0-3 views, and 5 never posted (agent-degree, eim1-daughter, customs-hack, chatbot-caves, robot-bubble; the last 3 because of TikTok's verify-identity block Dec 25-26). Two-week averages for the 30 usable videos: 256 views / 12.27s / 4.74% full, down from 17.37s / 7.41% the week before. Story mix explains most of that drop.

- **Named ChatGPT/OpenAI product launches are still the only reliable 1K+ posts.** chatgpt-live-video got 1,495 views / 17.4s / 8.2% full, 92% For You. Older ones kept growing: astra-hears is at 2,075 (21.8s / 12.9%) and chatgpt-pause at 2,067. Keep giving the midday slot a launch viewers can try themselves.
- **Skip claims, settings and how-to stories. They hold worst.** ai-off-search 5.1s / 1.3%, astra-pins 6.9s / 2.9% (67% Search, so searchers bounce), adobe-ai-off 7.1s / 1.3%, chatgpt-skydive 8.3s, beal-proof 10.1s / 3.9% ("OpenAI says its AI proved..."), war-jobs 4.5s / 0.9%. An off switch or a vendor's claim isn't a story.
- **Favor concrete stakes: hacks, money, infrastructure, an AI doing something odd.** Best holds: chip-lockdown 21.4s (Congress votes 331-0), payment-hack 20.4s / 8.8%, claude-biology-bets 20.1s, claude-cut-data 18.5s / 7.1%, gas-for-ai 18.5s / 7.8%. Earlier: ai-on-hold 25.5s / 10%, tetris-trap 18.3s / 12.6%. Lead with the number or the act in the first 3 words.
- **Chatbot lawsuits didn't repeat PolyBuzz.** polybuzz-suit is now at 45K views / 17.5s / 7% / 239 saves / 202 shares / 11 follows, and it's 96% Search ("polybuzz age verification"). Lookalikes flopped: gemini-runaway-suit 8.7s / 1.5%, grok-betting-suit 8.7s / 3.3%, facestealer-chatbots 8.6s / 3%, muse-ads 10.7s / 1.6%. The win came from parents searching a small app's name, not from "chatbot sued" stories in general. Only take these when the app is one people search (PolyBuzz, Talkie, Character.AI) and a kid or user was harmed. Skip big-lab lawsuits (Gemini, Grok, Meta).
- **For You vs Search:** the 21 For You-led videos (Search under 30%) averaged 269 views / 12.9s / 5.05% full. The 7 with 30%+ Search averaged 271 / 12.1s / 4.03%. Search adds reach only when a name is trending. Otherwise searchers leave sooner, so pick stories For You viewers will watch.
- **Slots (Dec 14-27, usable only):** morning 7 videos, 219 views / 15.5s / 6.3%; midday 12 videos, 346 / 11.6s / 4.75%; evening 11 videos, 183 / 10.9s / 3.75%. The evening "strongest hook" picks underperformed (the lawsuits and facestealer). Put the concrete-stakes story in the evening, not the lawsuit.
- **Morning posts keep getting stuck.** 5 of the 6 stuck posts were morning slots (muse-subpoena, shakespeare-debt, ai-pay-london, friend-999, claude-math; plus grok-lawsuits in the evening). chatgpt-water and chip-smuggling earlier were mornings too. This is a posting/distribution problem, not the stories, so ignore those rows for story decisions.
- **Hook drop-off still hasn't moved.** Every usable video loses most viewers at 0:01 or 0:02.
- **Comments are basically just our pinned comment.** Usable videos averaged 1 comment each (29 across 30). Only grok-betting-suit (3), metr-cheating (2) and gas-for-ai (2) got more. The either/or questions aren't getting replies. Ask something viewers can answer from their own life in one word, and make it sharper.
- **Sound test: still too thin to call.** Music at -12 dB (Nov 3-5, 6 usable videos) averaged 7.53s / 2.47% full. Trending sound at volume 0 (Nov 5-10, 13 videos) averaged 11.97s / 3.94%. Sound at ~-35 dB (since ~Nov 11, 112 usable videos) averaged 13.60s / 5.57% (13.56s / 5.56% without polybuzz-suit). Voice-dominant still beats the -12 dB group, but that group is 6 old videos, and story type moves these numbers far more than the mix. Keep the narration fully dominant.
- **Anomalies:** grok-lawsuits, muse-subpoena, shakespeare-debt, ai-pay-london, friend-999 and claude-math (Dec 15-24) are stuck, along with the older ones already listed. Ignore them. A Daily Huddle NBA-expansion video was also posted to this account on Dec 17 at 8:00 PM (id 7720442572237212958, 308 views). It's not an explainer, so ignore it. Rows from Dec 26 on are under 3 days old, so re-read them next week.
