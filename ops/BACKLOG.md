# Backlog

The nightly run first delivers the 3 explainers. With leftover time it ships ONE improvement from the top of this list
(on a branch + PR), verified with a render. Re-rank on Sundays. (Podcast-clip items are parked with that track.)

## Next
- [ ] (2026-12-28) Promote hospital-outage.js (nurses station OFFLINE monitors, paper charts, waiting room, surgery board), artex-kit.js (misused pen-test tool + FBI notice + exposed-console grid), server-charges.js (A->B->C transfer, server counts, evidence board, case shelf, charges-not-convictions) and otome-sofa.js (companion/romance app). work/ is not committed; re-derive from the videos if lost. Also: Kokoro says "otome" as "autumn" (pronunciation entry in voice.py).
- [ ] (2026-12-27) Promote silent-cut.js ("an AI quietly changed the data": belt + scissors, inspect/MISSING, refusal-vs-silent split) and safety-desk.js / night-sofa.js. work/ is not committed, so re-derive them from the videos/2026-12-27 MP4 if the work/ copies are gone. Library nits: unknowns tags overlap the next card; bank-desk sheet title fixed at 12 px.
- [ ] (2026-12-27) Thumbnail: let script.json pick the background frame (e.g. `thumbnail.at` seconds); the auto pick used a beat-2 frame for claude-cut-data.
- [x] (done 2026-12-27, PR #101) (2026-12-20) voice.py/caption cleaner: `*two words*` stress markup leaks "*" into captions (only single-word `*x*` is stripped); strip multi-word spans or reject them in `voice`.
- [x] (done 2026-12-18, PR #91) (2026-12-18) Caption cleaner (engine/render/templates/ai-shorts/core.js ~line 143) strips a trailing ")" from tokens like "401(k)" -> "401(k"; keep ")" when the token contains "(". Promote kids-gemini.js, pin-watch.js, shred-rebuild.js, betting-suit.js (neutral defaults) — work/ is not committed, do it soon.
- [x] (done 2026-12-17, PR #90) (2026-12-17) Promote states-v-labs.js, sworn-statements.js, photo-off.js, court-roll.js.
- [ ] (2026-12-17) photo-off.js setting mode: the person's head overlaps the dialog sidebar; move the figure right or down.
- [x] (done 2026-12-16, PR #89: job-lure.js promoted) (2026-12-16) Promote tonight's job-lure.js (fake-job / recruitment-scam /
      AI-misuse takedown; hook/story/pitch/office/funnel/bans/caveat) with neutral defaults.
- [ ] (2026-12-14) Promote chat-stroke.js (hook/chat/alert modes: "a chatbot noticed something in the conversation") and lectern-quote.js
      (long wrapped quote + `paraphrase` flag; fixes lectern-warning chip running off-frame) with neutral defaults; hospital name as a param.
      2026-12-16: NOT done, the work/ sources are gone (work/ is not committed; only the rendered mp4 survives on videos/2026-12-14).
      Re-derive as library `chatbot-notice.js` and `lectern-quote.js` from the description, or promote the same night next time.
- [x] (done 2026-12-13, PR #85) (2026-12-13) Promote tonight's scenes: game-decoy.js, insider-exit.js, closed-hearing.js.
- [ ] (2026-12-13) insider-exit.js rulebook mode: default heading "Things we will not do" wraps awkwardly on the right page; consider promoting export-gate.js / indictment-unseal.js (chip-smuggling) with neutral defaults.
- [x] (done 2026-12-06, PR #76) (2026-12-06) Promote tonight's scenes: people-march.js, lab-cracks.js, account-sweep.js.
- [ ] (2026-12-06) lab-cracks.js story mode and account-sweep.js count mode: stage quiet ~1 s before first cue; lab-cracks door/shield art past x 840.
- [x] (done 2026-12-05, PR #74) (2026-12-05) Promote tonight's scenes: file-room.js, royalty-pipe.js, chat-sale.js.
- [ ] (2026-12-05) chat-sale.js split mode: buyer-name pill briefly covers the mover's head; royalty-pipe robot singer and chat-sale
      gavel/buildings reach past x 840 (art only, no text).
- [x] (done 2026-12-04, PR #73) (2026-12-04) Promote tonight's scenes: address-heist.js, toy-pulled.js, alarm-coin.js.
- [ ] (2026-12-04) toy-pulled.js nits: caveat mode's lifted box ends in the header area; gate stamp crosses the checklist chips.
- [x] (done 2026-12-03, PR #72) (2026-12-03) Promote tonight's scenes: ai-attacker.js (autonomous attacker vs shielded building; hook/story/number/todo/slip/caveat),
      feed-belt.js (recommendation conveyor + gate + stamps for platform label/moderation rules; hook/make/stop/sort/post/review),
      dots-plus.js (price-tier drop: hook price-tag flip, plans cards, drop scale, two-lane usage limit). Make story text params.
- [x] (done 2026-12-02, PR #70) (2026-12-02) Promote tonight's scenes: court-ai-phone.js (someone lets an AI talk for them in a hearing; hook/story/side/order/rule),
      cheat-lab.js (AI games the scorer; hook/intro/examples/adds/caveat), cheat-board.js (rate board, up to 5 bars rising on cue),
      charm-order.js (gadget ordered through an agent; hook/sale/quote/what/specs/caveat).
- [x] (done 2026-12-02, PR #69) (2026-12-01) `clipper explainer` always writes data/ledger.json + deliveries/<date>.md, so producers told not to touch them
      either do it anyway or skip the command (then the ledger entry has to be added by hand). Add a `--no-ledger` flag, or make
      the lead's `--no-render --date` run also write the ledger entry, and update the producer brief in skill section 0.
- [x] (done 2026-12-01, branch daily/2026-12-01-scene-params) (2026-11-20) Library scenes with story numbers baked into drawing code: debut-day.js ($83 line, price curve),
      muse-mixup.js (two bank balances), chip-alert.js (99% count-up); make them params. Also list the 2026-11-19 PR #54
      scenes in the engine/render/README.md index.
- [ ] (2026-11-19) Fold the Java4Shell producer's tweaks into the library: foundation-flaw.js `sites` param, `fixed`/`fixedCue`
      patch trigger and flatter camera (copy: work/.../java4shell/scenes/java-slab.js); server-door.js flatter camera option
      (server-door-j.js). Those work files are not committed, so re-derive from the diff notes if the container is gone.
- [x] (done 2026-11-20 via the brief) (2026-11-19) Producers share scratchpad/qa/: give each producer its own scratch subfolder in the brief (a helper
      script got overwritten tonight).
- [x] (PR #49 merged 2026-11-15) (2026-11-15) Promote tonight's scenes: exam-hall.js (exam hall; hook/scores/method/proctor; remove no-op
      ctx.save/restore lines in officer()), confession-desk.js (police desk self-report, pass under review; confess/caveat),
      ipo-orderbook.js (order slips vs share supply; hook/pitch/book), ipo-allocation.js (who gets shares, retail slice,
      price/trade dates; hands/retail/next). The two IPO modules share hall-drawing code: make it one helper.
- [x] (done 2026-12-03, PR #71) (2026-11-15) Slow-news nights: the 3-day feed often has fewer than 3 stories that clear the gates. Add more
      consumer feeds (e.g. AP technology, Yonhap/Korea Herald English, Guardian tech) to config/news_sources.json.
- [ ] (2026-11-14) Promote tonight's scenes: worry-board.js (ranked survey board, item rockets to #1; hook/survey/climb),
      hype-balloon.js (AI-stocks balloon, pin that never pops, spillover to factory/house; worry/spill), debt-datacenter.js
      (IOUs from lenders to a data center, $ count-up, year-vs-year bars), agent-wallet.js (agent checkout: hook/intro/gate/
      approve/token/limits). Port the Wallet producer's agent-door.js fixes to the library (date pill x 300->340, person
      x 115->215, robot start 260->320, doorman pill fades when `named` is set).
- [ ] (2026-11-14) Skill section 3 word budget: am_adam at 1.0 reads ~3.1 words/s on some scripts (170 words -> 58.7 s);
      measure on the last week's voice.json files and update the words/seconds formula and the 150-180 guide.
- [ ] (2026-11-13) Promote tonight's scenes: radar-room.js (control room, AI advisor card to human; hook/chain/caveat),
      sky-routes.js (map rollout to N sites, data streams into a robot, reroute savings), freeze-suit.js (lawsuit asks to
      pause; hook/filed/argue/loop/ask/reply), fake-storefront.js (cardboard fake shop; hook/types), chatbot-test.js
      (third-party chatbot test; test/bars/warn/caveat).
- [~] (PR #46 merged 2026-11-12: 9 United/Big Walk scenes promoted, verified with stills; latham-awards + kit helpers still open) (2026-11-12) Promote tonight's scenes: airline-counter.js (generic terminal, counter, boarding pass, stamp),
      kiosk-attest.js (a person must confirm), fine-print-cancel.js (clause typed verbatim + stamp), blocked-street.js,
      review-wall.js (review bomb + "still liked overall"), jury-pledge.js, code-wall.js (tiny AI share of a big codebase),
      latham-awards.js pot/counts modes (prize pool, what qualifies) and its envelope/trophy/jar/coinRain helpers for kit.js.
- [ ] (2026-11-10) Library rulebook-list.js: topic pills run past x 915 after the template zoom (AU producer used a
      local narrow copy). Add a list-x/width param and verify with a still.
- [ ] (2026-11-10) Promote tonight's scenes: watchdog-gate.js (AU: robot leaves building, watchdog arrives, law-wall gap
      being filled; modes hook/recap/loophole), usage-studio.js (Apple: AI usage fuel gauge, paid top-up pack, menu,
      roll-over strip; modes hook/story/pack/topup), meter-crowd.js (crowd with gauges + country chips), effect-builder.js
      (Instagram: prompt -> filter, comic-ink portrait helper, review conveyor, Try-it share; 6 modes).
- [x] (PR #47 2026-11-13: _path import added; 73 tests OK, each file runs directly) (2026-11-10) engine/tests: test_fixes, test_news, test_repeats fail when run directly (ModuleNotFoundError:
      clipper); give them the _path.py import the passing tests use, so the suite is a usable pre-push check.
- [x] (PR 2026-11-09: X0 160, X1 650, RX 722, cards ~20-28 px lower; still checked) Library token-take.js still too far left: all 3 producers again moved it in local copies
      (take card X0 130 -> 150-172; Token RX 735 -> 712-722; jet-power also moved both cards down ~30 px off the header).
      Port those numbers to the library and verify with a still.
- [x] (PR #45 2026-11-10: loudnorm's dynamic fallback lands ~0.8 dB low; voice now trims with one capped linear gain -> -14.0) Loudness lands at -15.0/-15.1 LUFS on every render (target ~-14); check the voice normalisation step.
- [ ] (2026-11-09) Promote: jet-power.js (trailer engine, airliner, generator, house, calendar), jobs-chart.js,
      two-counts.js (balance scale), home-arrival.js (sheeted robot), astro-shelf.js.
- [ ] (2026-11-08) `clipper explainer --no-render` bugs: (a) re-running it clobbers a hand-written header at the top of
      deliveries/<date>.md (replaced it with a duplicate of the block); (b) it does not rewrite out/<date>/<id>.drive.json,
      so post-copy fixes miss the Drive doc. Also: producers must not invent source URLs they could not open (NYT).
- [ ] (2026-11-08) Promote tonight's scenes: inside-check.js (METR: redact, share, outpace), old-lock.js (RSA: hook,
      keys, seal, sandbox), empty-office.js, license-desk.js, paper-trail.js, chip-checkpoint.js (Nvidia).
- [x] (PR 2026-11-07: X0 82 -> 130, X1 612 -> 640; checked in the ARTEX render) Library token-take.js: question card left
      edge sits at x~20 after the template zoom (text ~56), outside the x>=60 safe area on every video.
- [ ] (2026-11-07) Promote tonight's scenes (work/ is lost with the container: re-create from the videos if needed):
      use-vs-pay, spend-chart, price-war (Ramp), stacks-code, agent-graph, proof-flood, review-wait (Axiom). weak-login,
      and server-door/two-sides safe-area fixes went in on 2026-11-07.
- [ ] (2026-11-06) Skill word budget: am_adam (default since 11-05) reads ~3.2 words/s, so the skill's 150-180 words give
      ~55 s; producers needed 188-198 words for 64-65 s. Re-measure and update SKILL.md section 3 + the voice budget hint.
- [ ] (2026-11-06) Promote tonight's scenes to the library: trip-agent.js (AI agent/assistant builds UI), muse-call.js
      (video call with an AI avatar, devices), bank-peek.js (read-only access to bank/money data).
- [x] (PR #28 merged 2026-10-25: newest build auto-picked; prune 403 still open) render.mjs hard-coded chromium_headless_shell-1194 (gone; 1243 installed): pick the newest
      /opt/pw-browsers/chromium_headless_shell-*/ automatically. Also publish-videos.sh prune gets 403 deleting old videos/*.
- [x] (PR 2026-10-23: drive_card body is pure ASCII + "(end)" tail; read back clean) Drive archive: text/plain docs mangle emojis (mojibake) and drop the last ~20 chars (2026-10-22). Cause: Latin-1 read +
      cut by the UTF-8 byte excess, so ANY non-ASCII char (BMP emoji, "·") breaks it.
- [ ] `clipper explainer --no-package`: render + drive.json without touching deliveries/ledger (parallel producers),
      and let `--no-render` add the ledger entry when the MP4 exists.
- [ ] Library defaults: make self-graded (me=Meta), muse-paywall (Muse/Wonder), fund-link (kospi*/sp* names), and (2026-10-14)
      ai-traces/charged-caveat (OpenAI), cheap-board (Bloomberg), scam-guard intro (DeepMind/GovTech) generic; pass old values explicitly in old clips.
- [ ] Library company-reply.js: text defaults still name OpenAI / "industry-leading age-specific protections"; make generic
      and pass old values in old clips (2026-10-29).
- [ ] Timeline card: label text ~22 px, below the 24 px legibility floor (2026-10-13); raise it.
- [x] (in the 2026-10-15 briefs) Producer brief: each producer uses its own scratchpad subfolder for QA stills (2026-10-13 collision).
- [x] (PR 2026-10-15: drive_safe() in explainer.py writes 4-byte emoji as [name]) Drive docs: emoji arrive garbled (2026-10-12: text/html with &#x..; entities ALSO garbles; writing emoji as
      [unicode name] works -> do that in explainer.py drive_card) (text/plain upload read as Latin-1). Tried 2026-10-11: base64Content +
      "text/plain; charset=UTF-8" still garbles. Next: upload text/html with emoji as &#x...; entities, or strip emoji
      from the drive card (explainer.py drive_card).
- [x] kit.js: `K.phase(t, a, b, ease)` should clamp before applying a custom ease (two producers hit it 2026-10-11);
      library `ai-wonders.js`: its label at y 480 touches the docked header (move to ~570).
- [x] (PR #12; agent-office, license-gate, own-copy, sofa-choice not promoted) Promote 2026-10-11 scenes: brake-track, harness-log, agent-office (AI brake); server-swap, plea-court, route-map,
      license-gate (chip swap); ports-multiply, lawyer-letter, robot-decompile, own-copy, sofa-choice + gameProps
      helpers (game ports). Note: work/ is not kept between containers, so promote the same night.
- [x] (PR #13) Promote 2026-10-12 scenes: strike-map (appearAt), cloud-reveal, apps-fail, go-underground, both-sides (Yandex);
      grad-ladder, lectern-warning (real speaker as text on a screen), job-tsunami, two-roads (first jobs); si-order,
      rename-street (+ kit primitives drawSignBoard/drawCivic/drawLift) (SI rebrand).
- [x] (branch daily/2026-10-23-scene-library) Promote 2026-10-23 scenes: lobby-hill (6 modes; Nvidia / Anthropic / OpenAI / Meta / Google names, $ amounts, July-Sept 2026 and story-word cue defaults -> Company A-C / Firm A-E, round amounts, "This quarter", fractions; arrive gains nameCues); diagnosis-panel, case-race (83/36 -> 70/40), doctor-alone (Suleyman quote -> placeholder), engine-reveal, exam-room (first medical scenes; doctor/clinic helpers stay per file); rollout-tower (UBER / ChatGPT Work / OpenAI / Oct 22 / 30000 -> COMPANY / AI assistant / AI maker / This week / 10000), agent-apps, pilot-grow (1,000 / Codex defaults made generic), inbox-agent (July / -10% / Uber defaults made generic, monthCue alias), coworker-payoff. All 11 accept "word#n" cues. Kit doctor helper (drawDoctor) still a candidate: 4 files carry their own copy (diagnosis-panel, case-race, doctor-alone, exam-room).
- [x] (branch daily/2026-10-19-scenes) Promote 2026-10-19 scenes: robot-standoff (6 modes; delivery robot / officer / courier / balance scale; "word#n" cue syntax; Center City / Uber / Avride / March / $10,000 defaults made generic); slice-off, value-steps, fund-paths, share-grid (+ matchBadge), fine-print, trust-question (benefit fund; Anthropic / Public Benefit Fund / 5% / $48 billion / Business Insider defaults -> Company / New fund / 10% / $10 billion / Source); call-human, scanner-launch (was orb-launch), deepfake-wire, three-match, agent-tether, launch-caveats (was bank-caveat) (human check; World / Money20/20 / Sam Altman / Zoom / Hong Kong / 25.6 / Germany defaults made generic). All story-word cue defaults dropped (fractions). drawOrb copies left per file (variants differ; kit unchanged).
- [x] (branch daily/2026-10-18-scenes) Promote 2026-10-18 scenes: terms-rewrite (3 modes), web-crawlers, shop-site (Meta terms; company/clause/date/quote defaults made generic); agent-door, id-check, door-row, bank-vault, order-overturned (was court-order), click-buy (agents blocked; store/bank/airline name cues dropped); site-bypass (wallet raid; years 24 -> 10, ask generic). wallet-raid not promoted (story-specific: crypto test network, OpenAI quote/dates).
- [x] (branch daily/2026-10-17-scenes) Promote 2026-10-17 scenes: hire-door, time-clock, manager-hands, hq-report (junior hires; generic number defaults); app-review-gate (nudify-app ban; store/rule/count defaults made generic, ruleTag + removed params, cue fallbacks now fractions of the scene); lab-to-live, keys-lying-around, wall-off-test, who-checks-locks (rogue agents; agency defaults made generic, wall-off-test gains code).
- [x] (branch daily/2026-10-16-scenes) Promote 2026-10-16 scenes: tab-peek (ChatGPT in Chrome; mode atlas -> switch, product-name defaults made generic), deepfake-court (deepfake evidence; generic survey/date defaults), lab-inspectors (was inspectors), no-veto, bank-examiner, outside-look (AI inspectors).
- [x] (branch daily/2026-10-15-scenes) Promote 2026-10-15 scenes: eight-filings, sofa-hooked, court-asks, company-reply, kids-question (states sue); player-label, track-sorter, song-flood, app-hop (AI music labels; track-sorter gains detectLabel/tagged/untagged, sofa-hooked gains yes); fab-trophies, earnings-vault, profit-split, wafer-lab (chip-foundry record).
- [x] (PR #15) Promote 2026-10-14 scenes: open-letter-wall, sandbox-escape, incident-logbook, watchdog-payoff, bug-room, ai-traces, cheap-board, charged-caveat, scam-guard.
- [x] (PR #14) Promote 2026-10-13 scenes: launch-stage, muse-paywall, power-bet, self-graded (Muse Wonder); chip-casino, market-board, factory-dim, fund-link, demand-queue (chip casino); smart-home-hop, tv-box-lab, no-off-switch (self-replicate).
- [ ] Promote tonight's scenes (tip-form, pull-the-plug, form-flood, loophole-run, spam-delay, paper-flood, proof-checker,
      claimed-proof, prize-stage, microscope-cilia, experts-check, two-claims) into the shared library with stills.
- [x] scripts/publish-videos.sh: delete the leftover local `videos/<date>` branch so a same-day re-run works (PR 2026-10-10).
- [ ] Promote the Sabi scenes after making the product prop a param (claims-pedestal, type-tap-talk, sensor-cap-bench).
- [ ] Scene library growth: aim for 25+ reusable story scenes (launch event on stage with a generic presenter,
      lawsuit/courtroom, layoffs at an office, chip factory, phone app update, kids using AI at school, doctor's office,
      robot in a warehouse, data center power grid, stock-ticker-free 'money' scenes). Each with params + stills.
- [ ] More kit settings: newsroom, classroom, hospital, warehouse, stage/keynote, street by day.
- [ ] Explainer polish: background music bed generated in code (subtle synth pad, ducked under the voice), sound
      effects for stamps/pops/whooshes generated in code; more kit settings (newsroom, hospital, classroom, street at day).
- [ ] (Parked, owner decision 2026-10-09) X pulse: popular AI posts via the official X API ($0.005/post, ~$4.50/mo
      for ~30 posts/night). Revisit once the channel earns money; free sources only until then (Techmeme added).
- [ ] Speaker turns: detect speaker changes (pause + pitch/energy shift, or a light diarization model that runs on CPU
      with no token) and show a small name tag when the speaker changes; never guess a wrong name.
- [ ] "Fact card" overlays: when a clip states a number or names a company/model, show a clean info card (e.g.
      "GPT-5 · OpenAI · 2025") for 2-3 s. Adds real transformation (rights + Reels originality). Facts must be checked.
- [ ] Silence and filler trimming inside a clip (cut "um"s and gaps > 0.6 s) without making speech sound spliced.
- [ ] Two more visual styles; rotate so no two clips in a night share a style.
- [ ] A/B variants: render each clip with 2 hooks; deliver both covers so Charlie can pick.
- [x] Original-content track: fully animated narrated explainers (shipped 2026-10-09).
- [ ] Use publisher transcripts when feeds provide them (faster, more accurate), else whisper.
- [ ] Weekly performance review automation from ops/PERFORMANCE.md.
- (2026-11-11) Kokoro lexicon: "Claroc" (reads ~"Cleroc") and "SpaceXSI" (reads "SpaceX S I"); add pronunciations.
- (2026-11-11) Promote scenes: work/explainers/2026-11-11-explainer-claude-meetings/scenes/meeting-live.js,
  2026-11-11-explainer-ring-drone/scenes/{drone-home,rover-patrol}.js, grok-links.js (publish + wall modes).
- (2026-11-11) Producer prompts: give each producer its own scratch folder (they share the session scratchpad).

- [done #88] (2026-12-15) Skill pacing estimate is stale for Kokoro am_adam: 175 words read in 58.4 s (Skydive), 179 words = 64.7 s, 180 = 63.8 s.
  Update SKILL.md section 3 to ~180-200 words for 62-75 s and re-derive `seconds ~= words / k + c` from the last 10 voice.json files.
- (2026-12-15) Promote to the scene library: skydive-mac.js (AI operates your computer; desk/race/pause modes), grok-mdl.js (case
  folders -> one court, balance-scale caveat), agent-degree.js (AI does coursework / oral exam call).
