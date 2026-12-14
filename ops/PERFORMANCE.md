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
| 2026-12-07 | detector-flag | TikTok | v2 | 218 |  |  | 5 | 3 |  |  |  | Morning slot; id 7716545701034904863; only views/likes/comments read Dec 14 (analytics page not read); sound ~-35 dB |
| 2026-12-07 | etsy-exodus | TikTok | v2 | 320 |  |  | 11 | 4 |  |  |  | Midday slot; only views/likes/comments read Dec 14 (analytics page not read); sound ~-35 dB |
| 2026-12-07 | polybuzz-suit | TikTok | v2 | 38000 |  |  | 763 | 141 |  |  |  | Evening slot; BREAKOUT: ~38K views, account traffic that week was 86% Search, so almost certainly search-driven (9-year-old on a 17+ AI app, Google + PolyBuzz lawsuit); only views/likes/comments read Dec 14, re-read full analytics next week; sound ~-35 dB |
| 2026-12-08 | nyt-grok | TikTok | v2 | 413 |  |  | 6 | 0 |  |  |  | Morning slot; only views/likes/comments read Dec 14; sound ~-35 dB |
| 2026-12-08 | ck3-ai-writing | TikTok | v2 | 11 |  |  | 0 | 0 |  |  |  | Midday slot; ANOMALY: 11 views, stuck distribution; ignore for story decisions; sound ~-35 dB |
| 2026-12-08 | stair-robots | TikTok | v2 | 346 |  |  | 11 | 1 |  |  |  | Evening slot; only views/likes/comments read Dec 14; sound ~-35 dB |
| 2026-12-09 | dwarf-planet | TikTok | v2 | 346 | 11.36 | 4.5 | 13 | 1 | 0 | 3 | 0 | Morning slot; FY 68%, Search 32%; drop-off 0:01; search: "ai discovered a planet"; id 7717288515117026590; sound ~-35 dB |
| 2026-12-09 | crypto-ban | TikTok | v2 | 387 | 17 | 7.2 | 10 | 2 | 0 | 3 | 0 | Midday slot; FY 78%, Search 21%; drop-off 0:01; search: "anthropic usage policy"; id 7717349893873962271; sound ~-35 dB |
| 2026-12-09 | colossus-smog | TikTok | v2 | 621 | 23.17 | 6.1 | 18 | 4 | 4 | 5 | 1 | Evening slot; FY 53%, Search 46%; drop-off 0:01; search: "MIT Carbon Mapper Colossus 2 Study"; id 7717458734410173727; default cover (thumbnail upload failed); sound ~-35 dB |
| 2026-12-10 | chatgpt-water | TikTok | v2 | 2 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 2 views, stuck distribution; ignore for story decisions; id 7717658504156187935; sound ~-35 dB |
| 2026-12-10 | chatgpt-pause | TikTok | v2 | 1490 | 22.39 | 9.2 | 42 | 6 | 3 | 14 | 3 | Midday slot; FY 84%, Search 16%; drop-off 0:01; search: "ChatGPT Harmful Chat Interventions"; id 7717718665415642398; sound ~-35 dB |
| 2026-12-10 | jobless-attacks | TikTok | v2 | 311 | 13.27 | 5.3 | 12 | 1 | 1 | 3 | 0 | Evening slot; FY 91%, Search 8%; drop-off 0:01; search: "cyber attack by ai all over the world"; id 7717831996239547678; sound ~-35 dB |
| 2026-12-11 | getty-appeal | TikTok | v2 | 374 | 18.27 | 8.9 | 9 | 2 | 2 | 3 | 1 | Morning slot; FY 89%, Search 9%; drop-off 0:01; search: "getty images"; id 7718027707174391071; sound ~-35 dB |
| 2026-12-11 | nscale-pause | TikTok | v2 | 363 | 15.1 | 7.5 | 10 | 6 | 1 | 2 | 2 | Midday slot; FY 80%, Search 18%; drop-off 0:01; search: "Nscale Monarch Campus Construction Pause"; id 7718091721971617038; sound ~-35 dB |
| 2026-12-11 | hertz-scanners | TikTok | v2 | 202 | 12.26 | 5.3 | 3 | 1 | 0 | 1 | 0 | Evening slot; FY 95%, Search 4%; drop-off 0:01; id 7718198282186444063; sound ~-35 dB |
| 2026-12-12 | ai-on-hold | TikTok | v2 | 437 | 27.71 | 10.2 | 14 | 2 | 0 | 1 | 0 | Morning slot; FY 97%, Search 3%; drop-off 0:01; search: "anthropic"; id 7718399716748266737; sound ~-35 dB; data <3 days old |
| 2026-12-12 | astra-hears | TikTok | v2 | 1230 | 21.88 | 12.9 | 24 | 1 | 1 | 8 | 2 | Midday slot; FY 81%, Search 19%; drop-off 0:01; search: "gpt 6.3 astra"; id 7718462817459899678; sound ~-35 dB; data <3 days old |
| 2026-12-12 | maryland-emergency | TikTok | v2 | 281 | 11.83 | 4.8 | 7 | 1 | 3 | 3 | 0 | Evening slot; FY 63%, Search 35%; drop-off 0:02; follow-up to jobless-attacks; id 7718571380194675999; sound ~-35 dB; data <3 days old |
| 2026-12-13 | chip-smuggling | TikTok | v2 | 0 |  |  | 0 | 1 |  |  |  | Morning slot; ANOMALY: 0 views, stuck distribution; ignore for story decisions; id 7718771508050545950; sound ~-35 dB |
| 2026-12-13 | google-quits | TikTok | v2 | 335 | 12.85 | 4.8 | 7 | 2 | 0 | 2 | 0 | Midday slot; FY 83%, Search 16%; drop-off 0:01; id 7718832850497293581; sound ~-35 dB; data <1 day old |
| 2026-12-13 | tetris-trap | TikTok | v2 | 178 | 17.51 | 11.4 | 4 | 3 | 0 | 1 | 0 | Evening slot; FY 97%, Search 3%; drop-off 0:01; id 7718942676212665631; sound ~-35 dB; data <1 day old |
| 2026-12-14 | aus-hacks | TikTok | v2 | 198 | 18.54 | 5.6 | 2 | 0 | 0 | 1 | 0 | Morning slot; Search 53%, FY 48%; drop-off 0:01; id 7719140839355616543; sound ~-35 dB; data ~2 hrs old |

What we're watching: v2 should raise Avg watch and Full % (cold open, loop) and Comments (Token's take +
question). Compare v1 vs v2 rows for the same slot (morning, midday, evening).

## Tik's read (2026-12-14)

Source: TikTok Studio, read 2026-12-14 ~10 AM-12 PM ET. 139 posts, 85 followers. Account last 7 days (chart Dec 6-12): **42.6K views (+376%)**, likes 992 (+557%), comments 272, shares 199, profile views 152, net followers +18. Viewers 28.1K, 27.1K new. Traffic: **Search 86.2% / For You 13.2%**, the fourth week in a row Search led, this time because of one breakout. Studio again listed no account-level search queries ("each search query has low traffic"), so query notes come from each video's page. Rows Dec 9-14 have full fresh numbers. Dec 7-8 rows only have views, likes and comments (the analytics pages couldn't be read this run), and Nov 13-Dec 6 rows only had views, likes and comments refreshed. Re-read Dec 7-14 fully next week. Of the 23 kit videos for Dec 7-14, 22 are up; the 23rd, chat-stroke (Dec 14 evening; that kit had only 2), is due tonight.

- **Breakout: polybuzz-suit (Dec 7 evening) hit about 38K views, 763 likes and 141 comments.** That's more than every other video on the account combined, and it drove the 86% Search week. The formula matches talkie-pulled (now 4,142) and chat-auction (2,055): a named AI companion/chatbot app plus a real kid or real users harmed plus a lawsuit or ban. Favor these: lead with the app's name (PolyBuzz, Talkie, Character.AI) and the person affected, and post it the same day.
- **ChatGPT/OpenAI product changes are the most reliable non-breakout wins.** chatgpt-pause got 1,490 views / 22.4s / 9.2% full / 14 saves / 3 follows, and astra-hears 1,230 / 21.9s / 12.9% full (search: "gpt 6.3 astra"). Both ran in the midday slot, which was the best slot this week (avg 761 views / 17.8s / 8.3% full vs morning 339 / 19.0s / 7.3% and evening 319 / 15.6s / 6.6%). Midday is no longer the leftover slot: give it a named-product change.
- **For You held better than Search this week, outside the breakout.** The 10 FY-led videos (Dec 9-14) averaged 531 views / 17.8s / 8.3% full; the 4 with 30%+ Search averaged 362 / 16.2s / 5.3%. Best holds: ai-on-hold 27.7s / 10.2%, colossus-smog 23.2s, tetris-trap 17.5s / 11.4% (an AI doing something odd on its own), getty-appeal 18.3s / 8.9%. Weakest: dwarf-planet 11.4s / 4.5%, maryland-emergency 11.8s / 4.8% (follow-ups to a story that didn't break out don't carry), google-quits 12.9s / 4.8% (one person's resignation with no stakes for the viewer), hertz-scanners 12.3s / 5.3% despite the "strongest hook" pick.
- **Hook drop-off still hasn't moved.** Every usable video loses most viewers at 0:01 (maryland-emergency at 0:02). Open on the name people search plus the surprising fact in the first 3 words and the first frame.
- **Comments are up, mostly from the breakout.** 141 on polybuzz-suit alone. Across the 14 usable Dec 9-14 videos: 32 comments, 15 shares, 9 follows. nscale-pause (6) and chatgpt-pause (6) led on comments. Keep the either/or question about the viewer's own life (their kids' apps, their ChatGPT account).
- **Stuck posts are still a drag: 3 of 23 got 0-11 views** (ck3-ai-writing Dec 8 midday, chatgpt-water Dec 10 morning, chip-smuggling Dec 13 morning). Ignore them for story decisions; it's a posting/distribution problem, not the stories.
- **Sound test: still too thin to call, and the comparison hasn't changed.** Nov 3-5 morning posts with music at -12 dB (6 usable videos) averaged 7.53s watch / 2.47% full. Trending sound at volume 0 (Nov 5 midday to Nov 10, 13 videos) averaged 11.97s / 3.94%. Since about Nov 11 the sound has been at about -35 dB (1-3%, so TikTok keeps the sound tag): 81 usable videos with watch data averaged 14.26s / 5.87%, and this week's 14 averaged 17.37s / 7.41%. Voice-dominant keeps beating the -12 dB group, but that group is 6 old videos with weak stories, and story type moves these numbers far more than the mix. Keep the narration fully dominant.
- **Anomalies:** siri-apps, ai-spend-stall, sat-breach, youtube-ai-music, crypto-confirmed, ck3-ai-writing, chatgpt-water and chip-smuggling are stuck; ignore them. Rows from Dec 12 on are under 3 days old (aus-hacks is ~2 hours old), so re-read them next week.
