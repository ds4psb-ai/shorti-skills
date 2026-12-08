# Kling 3.0 Motion Control

한국어: 원본의 움직임을 그대로 옮기는 방식이에요. 17초, 720p 이상, 소리 생성 없이, `character_orientation: video`.
English: it moves your image the way the original moves. 17 s, 720p or higher, no generated audio, `character_orientation: video`.
日本語: 元の動きをそのまま自分の画像に移します。17秒、720p以上、音声生成なし、`character_orientation: video`。

## 넣을 것 · What to attach · 入れるもの

- 모션 참고 영상: 원본 0.0~17.1초, 컷 없는 한 장면 · Motion reference: the original, 0.0–17.1 s, one uncut shot · 元の0.0〜17.1秒
- 이미지: 이미지 모델로 원본의 0초 장면에 내 인물이나 물건을 같은 자세, 구도, 빛으로 넣은 그림 · With an image model, put your
  person or thing into the original's first frame (same pose, framing and light) · 画像モデルで元の0秒の場面に自分の人物や物を入れた画像

## 프롬프트 · Prompt

```text
Animate the image with the motion of the reference video: the same moves on the same beats, the same camera and framing.
Keep: Shot straight down from overhead, locked off over a black desk with green leaves in the corners, soft even room light across fifteen chocolate squares on a white sheet of paper. Top-down 90-degree locked-off overhead camera centered on the white paper grid. Single continuous uncut shot from start to finish so the trick reads as real time. The drawn 3-by-5 grid on white paper with shaded boxes showing whenever a piece is lifted. The removed first square stays visible above the top-left corner of the grid until the end.
No captions, subtitles, on-screen text, logos or watermarks. No extra people. No phone, tripod or camera in the picture unless the source shows one. No cuts, zooms or camera moves that the source does not make. No slow motion.
```

Kling 3.0 Motion Control on: fal, Vercel AI Gateway, Higgsfield.
