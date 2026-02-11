# React Spring: Physics-based Animation Engine

React Spring is a spring-physics based animation library that should be your go-to for most UI animations. Unlike time-based animations (CSS transitions), spring animations are fluid, interruptible, and feel more "natural" to the user.

## Core Philosophy

- **Physics over Time**: You don't specify "duration". You specify "mass", "tension", and "friction".
- **Interruptible**: If an animation is midway and the target value changes, it smoothly redirects momentum to the new target without snapping.

## Essential Hooks

### 1. `useSpring`

The workhorse hook. Use it for animating single components.

```tsx
import { useSpring, animated } from "@react-spring/web";

function Toggle() {
  const [active, setActive] = useState(false);

  // Define the spring
  const styles = useSpring({
    opacity: active ? 1 : 0.5,
    scale: active ? 1.2 : 1,
    config: { tension: 300, friction: 10 }, // Brisk movement
  });

  // Bind to animated.div
  return (
    <animated.div style={styles} onClick={() => setActive(!active)}>
      Click Me
    </animated.div>
  );
}
```

### 2. `useTransition`

Essential for **mounting/unmounting** components (lists, modals, page transitions).

```tsx
import { useTransition, animated } from "@react-spring/web";

function ItemList({ items }) {
  const transitions = useTransition(items, {
    from: { opacity: 0, transform: "translateY(20px)" },
    enter: { opacity: 1, transform: "translateY(0px)" },
    leave: { opacity: 0, transform: "translateY(-20px)" },
    config: { mass: 1, tension: 280, friction: 60 }, // Gentle
  });

  return transitions((style, item) => (
    <animated.div style={style}>{item.text}</animated.div>
  ));
}
```

### 3. `useTrail`

Creates a "staggered" effect where elements follow each other. Perfect for lists or revealing page content.

```tsx
import { useTrail, animated } from "@react-spring/web";

function StaggeredList({ items }) {
  const trail = useTrail(items.length, {
    from: { opacity: 0, x: 20 },
    to: { opacity: 1, x: 0 },
  });

  return trail.map((style, index) => (
    <animated.div style={style}>{items[index]}</animated.div>
  ));
}
```

### 4. `useChain`

To orchestrate multiple animations (e.g., first expand a box, then reveal content inside). requires `useSpringRef`.

## Interpolation

Powerful feature to map animated values to other properties.

```tsx
const { o } = useSpring({ o: open ? 1 : 0 })

// o moves from 0 to 1. We map it to degrees and colors.
<animated.div style={{
  transform: o.to(val => `rotate(${val * 180}deg)`),
  background: o.to([0, 0.5, 1], ['red', 'orange', 'green'])
}}>
```

## Physics Configuration

Do not rely on defaults. Tune the "feel" using configs.

| Property   | Description             | Context                                         |
| :--------- | :---------------------- | :---------------------------------------------- |
| `mass`     | Weight of the object.   | Higher = Slower to start/stop (heavy feel).     |
| `tension`  | Tautness of the spring. | Higher = Faster, more energy (snap feel).       |
| `friction` | Resistance.             | Higher = Less bouncy, quickly settles (damped). |

**Common Presets (`@react-spring/web` exports `config`)**:

- `config.default`
- `config.gentle` (Good for UI interactions)
- `config.wobbly` (Playful, high tension/low friction)
- `config.stiff` (Instant feedback)

## Best Practices

1. **Always use `animated.div`** (or `animated.button`, etc.): This binds the animation outside React's render loop for performance.
2. **Avoid `duration`**: Rely on physics. If strictly needed, `duration` can be used, but it defeats the purpose.
3. **Imperative API**: For complex sequences, pass a function `api` from the hook (`const [props, api] = useSpring(...)`) to control `.start()`, `.stop()` manually.
