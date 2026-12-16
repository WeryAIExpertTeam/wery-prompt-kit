# Wery Open Prompt & Text Utility Kit


A dependency-free browser tool for drafting slide and storyboard JSON and previewing Unicode text. Use an HTTP server rather than opening files directly: browser modules typically do not load from `file:` URLs. Run `python3 -m http.server 8123`, open the local address printed by the server, and try the EN, JA, and KO pages. For a deployed site, run `sh stage.sh "$SITE_URL"` with the final HTTPS URL and publish `public/`. `SITE_URL` may contain a project subpath.


Choose a format, enter an audience and a goal, and assign a role per source line. Download the generated JSON and replace the example actions, notes, and evidence fields before using it. The Unicode tool shows a normalized copy and adds reversible decoration to ASCII letters and digits without modifying existing grapheme clusters. It does not transliterate names or infer their readings; keep the plain version for screen readers and systems that reject combining marks.



## Live Mirrors & Documentation

Use the browser-based toolkit or read the workflow playbook in your preferred language.

- GitHub Pages toolkit: [English](https://weryaiexpertteam.github.io/wery-prompt-kit/), [Japanese](https://weryaiexpertteam.github.io/wery-prompt-kit/ja/), [Korean](https://weryaiexpertteam.github.io/wery-prompt-kit/ko/).
- Cloudflare Pages toolkit: [English](https://wery-prompt-kit.pages.dev/), [Japanese](https://wery-prompt-kit.pages.dev/ja/), [Korean](https://wery-prompt-kit.pages.dev/ko/).
- Read the Docs playbook: [English](https://wery-prompt-playbook.readthedocs.io/en/latest/), [Japanese](https://wery-prompt-playbook.readthedocs.io/en/latest/ja/), [Korean](https://wery-prompt-playbook.readthedocs.io/en/latest/ko/).
- GitBook playbook: [English](https://wery.gitbook.io/wery-docs/index), [Japanese](https://wery.gitbook.io/wery-docs/index-1), [Korean](https://wery.gitbook.io/wery-docs/index-2).
- [Hugging Face Prompt Studio](https://wery-ai-studio-wery-prompt-studio.static.hf.space/): storyboard and visual direction prompts.
- [Working from source documents to editable slides](https://weryai1.substack.com/p/the-document-is-not-the-deck-a-better): an example workflow from the Wery AI newsletter.
