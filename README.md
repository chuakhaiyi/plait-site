<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/get-dark.webp">
  <img src=".github/readme/get-light.webp" alt="Your AIs, in one place. A Plait window where ChatGPT continues an essay that Claude started.">
</picture>

<div align="center">
<br>

<a href="https://plait.convistudio.workers.dev/download">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/btn-dark.webp">
  <img src=".github/readme/btn-light.webp" alt="Download for Windows" width="330">
</picture>
</a>

<a href="https://github.com/chuakhaiyi/plait-site/releases/latest"><img alt="Latest version" src="https://img.shields.io/github/v/release/chuakhaiyi/plait-site?style=flat-square&label=version&labelColor=1c2530&color=1b8a84"></a>

[Website](https://plait.convistudio.workers.dev) · [All versions](https://github.com/chuakhaiyi/plait-site/releases) · [Source code](https://github.com/chuakhaiyi/plait) · [User guide](https://github.com/chuakhaiyi/plait/blob/main/docs/GUIDE.md)

</div>

## Why Plait

You use more than one AI, and lose track of which one helped with what. Plait keeps all of it together.

- **See who did what.** Every chat shows which AI wrote each part.
- **Keep going at a limit.** When one AI runs out, another carries on from the same place.
- **Sort work your way.** Make a space for each course, project or hobby, and drag chats into it.
- **Let them work together.** Ask several AIs at once, or let one lead a team.
- **Give a space the whole goal.** Its coordinator splits it into jobs for your AIs, shows them on one board, and checks which files really changed. Good for an assignment, a feature with tests, a comparison or a long clean-up.
- **Set it and leave it.** Automations run on the days you choose, while Plait is open or waiting by the clock.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/coordinator-dark.webp">
  <img src=".github/readme/coordinator-light.webp" alt="The board of a space for a history essay. Claude and ChatGPT each draft a part, a reference list by Gemini needs a look because no file changed, the outline is ready, and a check of the quotes comes next.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/drag-dark.webp">
  <img src=".github/readme/drag-light.webp" alt="Two unfiled chats are picked up one after the other and dropped on their spaces, BIO 204 and History seminar, in the sidebar.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/autos-dark.webp">
  <img src=".github/readme/autos-light.webp" alt="The Automations page. Every weekday at 8, Gemini finds the news and Claude sums it up.">
</picture>

## Install

<img align="right" width="380" src=".github/readme/setup.webp" alt="Plait's setup window asks where the program, your conversations and your AIs' files should go.">

1. **[Download the setup file](https://plait.convistudio.workers.dev/download)** and open it.
2. **Windows may warn you.** Press **More info**, then **Run anyway**.
3. **Choose your folders**, or keep the ones it suggests.
4. **Sign in to your AIs.** Claude, ChatGPT and Gemini each need their own program, signed in by you: Claude Code, Codex and Antigravity CLI. One is enough to start.

It installs for your Windows account only and needs no administrator rights. Later versions install by themselves, and you can turn that off in Settings.

<br clear="right">

## About the Windows warning

> [!NOTE]
> The setup file is not signed, so Windows does not know it yet. The warning means "unknown". It does not mean that Windows found a virus.

Stop and delete the file if you got it anywhere other than here or the website, if your antivirus names a virus, or if the name in the warning is not `Plait-Setup` with a version number. If Smart App Control blocks it, leave Smart App Control on: Plait cannot run on that computer yet.

[The download page](https://plait.convistudio.workers.dev/download) shows each step in pictures.

<details>
<summary><b>Check that your file is the real one</b></summary>
<br>

In PowerShell, in the folder with the file, run:

```powershell
Get-FileHash .\Plait-Setup-*.exe
```

Compare the result with the `sha256` value next to the file on [the release](https://github.com/chuakhaiyi/plait-site/releases/latest). If they match, nobody changed the file on the way.

</details>

## Questions

<details>
<summary><b>What does it cost?</b></summary>
<br>

Plait is free. It uses the AI plans you already have, with their own limits.

</details>

<details>
<summary><b>Where are my conversations?</b></summary>
<br>

On your computer, in the folder you chose. What you write goes to the AI you are talking to, as it does in that AI's own app. Plait never sees your passwords for Claude, ChatGPT or Gemini.

</details>

<details>
<summary><b>Does it work on a Mac or Linux?</b></summary>
<br>

No, only on Windows.

</details>

<details>
<summary><b>How do I remove it?</b></summary>
<br>

Open Windows Settings, then Apps, find Plait and choose Uninstall.

</details>

## In this repository

The installers are under [Releases](https://github.com/chuakhaiyi/plait-site/releases), and the files here are a copy of the website. The app's code is in [chuakhaiyi/plait](https://github.com/chuakhaiyi/plait), where you can also [report a problem](https://github.com/chuakhaiyi/plait/issues).

Plait is free under the [MIT licence](LICENSE). It is an independent project and is not made or endorsed by Anthropic, OpenAI or Google.
