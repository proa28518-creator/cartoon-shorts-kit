# Rendering on GitHub Actions

Remotion needs a desktop Chrome build, which does not exist for Android/ARM. The repository is set up so
that every check, still and render runs on GitHub's Linux runners instead.

| Workflow | What it does | When |
| --- | --- | --- |
| `ci.yml` | typecheck + `npm run check` + `npm run check:doorway` | every push / pull request |
| `stills.yml` | renders several still frames from one bundle (set/look approval) | manual |
| `render-short.yml` | 20 parallel chunks → concat-filter merge → audio mux → verification → artifact | manual |
| `render-doorway.yml` | the old, short-specific version of the same pipeline | manual |

## Render a short

```bash
gh workflow run render-short.yml \
  -f entry=shorts/doorway_effect/index.ts \
  -f composition=DoorwayEffect \
  -f audio=public/audio/doorway_voice.wav \
  -f total_frames=1769 \
  -f checks=shorts/doorway_effect/checks.ts \
  -f scale=1 \
  -f crf=16
```

`render-short.yml` inputs:

- `entry` – Remotion entry file.
- `composition` – composition id (`DoorwayEffect`, `DoorwayEffectNoCaptions`, `DoorwayEffectSkeleton`).
- `audio` – voice track inside the repository, muxed after the merge.
- `total_frames` – must match the composition length (`FRAMES` in `layout.ts`).
- `checks` – checks file run by the preflight; empty string skips it.
- `scale` – `1` = 1080×1920, `0.5` = 540×960 for fast previews.
- `crf` – x264 quality; 16 is visually lossless for flat animation.
- `audio_filter` – ffmpeg chain applied while muxing. The default
  `volume=10dB,aresample=192000,alimiter=limit=0.794:level=false,aresample=48000,apad`
  lifts the raw voice-over to about −14 LUFS with a −2 dBFS true-peak ceiling and
  48 kHz output. Override it when the voice file is already mastered.

## What the pipeline guarantees

- the preflight typechecks the project and runs the camera/contact checks;
- each chunk renders 5 extra warm-up frames and trims them, so lighting is stable
  at chunk boundaries;
- the merge uses the concat **filter**, not the demuxer (the demuxer trusts each
  chunk's timestamps and drops frames);
- `Verify output` fails the job if the final frame count differs from
  `total_frames` or if the audio stream is missing.

## Download the result

```bash
gh run list --workflow render-short.yml --limit 1
gh run download <run-id> -n final-DoorwayEffect-scale1 -D out/
```

## Inspect a render

```bash
ffprobe -v error -count_frames -select_streams v:0 \
  -show_entries stream=nb_read_frames,width,height,r_frame_rate \
  -show_entries format=duration -of default=noprint_wrappers=1 out/final.mp4
```
