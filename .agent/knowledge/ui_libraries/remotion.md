# Remotion: Programmatic Video Generation

Remotion allows you to create videos using React. It renders a sequence of frames to an MP4 implementation. Ideally used for:

- Automated social media content
- Personalized videos
- Data visualization videos (charts/graphs)

## Core Structure

### 1. `Composition`

Defines the metadata of a video.

```tsx
import { Composition } from "remotion";
import { MyVideo } from "./MyVideo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="MyPromo"
      component={MyVideo}
      durationInFrames={300} // 10 seconds at 30fps
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ title: "Hello" }}
    />
  );
};
```

### 2. Time Control: `useCurrentFrame` & `interpolate`

Videos drive off the current frame number. Animations are mappings of Frame -> Value.

```tsx
import { useCurrentFrame, interpolate } from "remotion";

const Title = () => {
  const frame = useCurrentFrame();

  // Fade in from 0 to 1 between frame 0 and 20
  const opacity = interpolate(
    frame,
    [0, 20],
    [0, 1],
    { extrapolateRight: "clamp" }, // Stay at 1 after frame 20
  );

  return <div style={{ opacity }}>Hello</div>;
};
```

### 3. `Sequence`

Essential for timing scenes. It shifts the `currentFrame` relative to the sequence start.

```tsx
import { Sequence } from "remotion";

const MyVideo = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={60}>
        <Intro /> {/* Starts at frame 0 */}
      </Sequence>
      <Sequence from={60}>
        <MainContent />{" "}
        {/* Starts at frame 60. Inside MainContent, frame 0 is actually frame 60 */}
      </Sequence>
    </>
  );
};
```

### 4. `AbsoluteFill`

A layout helper. It essentially sets `position: absolute; top: 0; left: 0; bottom: 0; right: 0`. Use this as the root of most scenes to ensure they fill the video canvas.

## Backend-First Integration (Remotion Lambda)

Remotion shines when connected to n8n/Backend.

1.  **Backend** triggers a render job via API (Remotion Lambda).
2.  **Remotion** renders the React code into an MP4 in the cloud.
3.  **Result** is returned as a URL to the backend.

## Styling

Standard CSS, Tailwind CSS, etc., all work.
However, note that Layout changes should be deterministic. Avoid `100vh` (use `useVideoConfig().height`).
