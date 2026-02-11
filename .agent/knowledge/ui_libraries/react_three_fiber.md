# React Three Fiber (R3F): 3D in React

R3F is a renderer for Three.js that allows you to build 3D scenes using declarative components. It brings the power of the React ecosystem (state, hooks, props) to 3D development.

## Core Concepts

### 1. The `<Canvas>`

The portal into the 3D world. It renders a Three.js `WebGLRenderer` on a standardized canvas.

```tsx
import { Canvas } from "@react-three/fiber";

function Scene() {
  return (
    <Canvas
      shadows // Enable shadow map
      camera={{ position: [0, 0, 5], fov: 75 }} // Initial camera
      dpr={[1, 2]} // Handle high-DPI screens
    >
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Box />
    </Canvas>
  );
}
```

### 2. Everything is a Component

In R3F, `THREE.Mesh` becomes `<mesh>`, `THREE.BoxGeometry` becomes `<boxGeometry>`. Captialization implies a React component, lowercase implies a native Three.js element.

### 3. Hooks

#### `useFrame`

The most critical hook. It allows you to execute code on every frame (60fps), bypassing React's render cycle. **Use this for animation loop logic.**

```tsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function SpinningBox() {
  const meshRef = useRef();

  // Rotate the mesh every frame
  useFrame((state, delta) => {
    // delta is time since last frame (for smooth animation independent of FPS)
    meshRef.current.rotation.x += delta;
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry />
    </mesh>
  );
}
```

#### `useThree`

Access the internal state: `gl` (renderer), `scene`, `camera`, `size` (canvas dimensions).

```tsx
const { camera, gl } = useThree();
```

#### `useLoader`

Declaratively load assets (models, textures). Suspense-ready.

```tsx
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

function Model() {
  const gltf = useLoader(GLTFLoader, "/model.glb");
  return <primitive object={gltf.scene} />;
}
```

### 4. Events

R3F has a built-in raycaster. You can add pointer events directly to meshes.

```tsx
<mesh
  onClick={(e) => console.log('click')}
  onPointerOver={(e) => setHover(true)}
  onPointerOut={(e) => setHover(false)}
>
```

## Ecosystem (Recommendation)

Use **@react-three/drei** (German for "three"). It contains useful helpers like `<OrbitControls>`, `<Environment>`, `<Text>`, `<Html>`.

```tsx
import { OrbitControls, Environment } from "@react-three/drei";

<Canvas>
  <OrbitControls /> {/* Camera control */}
  <Environment preset="city" /> {/* Realistic lighting */}
  <Mesh />
</Canvas>;
```

## "Visual Engineering" Integration

- Combine **React Spring** with R3F for physics-based 3D animation.
- Do NOT use React state (`useState`) inside `useFrame` or high-frequency loops. Use refs (`useRef`) to mutate properties directly for performance.
