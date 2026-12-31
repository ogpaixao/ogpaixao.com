'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { MathUtils, SRGBColorSpace, TextureLoader } from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Dissolve de foto -> cartoon: ruído + varredura de baixo para cima.
// Na frente da transição a imagem vira blocos (pixelização) com brilho na borda.
const fragmentShader = /* glsl */ `
  uniform sampler2D uPhoto;
  uniform sampler2D uToon;
  uniform float uProgress;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    float n = noise(vUv * 7.0) * 0.6 + noise(vUv * 21.0) * 0.4;
    float d = uProgress * 1.35 - (n * 0.65 + vUv.y * 0.35);
    float t = smoothstep(0.0, 0.04, d);
    float edge = t * (1.0 - smoothstep(0.04, 0.16, d));

    vec2 uv = mix(vUv, floor(vUv * 64.0) / 64.0, edge);
    uv.x += (n - 0.5) * 0.04 * edge;

    vec4 a = texture2D(uPhoto, uv);
    vec4 b = texture2D(uToon, uv);
    float alpha = mix(a.a, b.a, t);
    vec3 rgb = mix(a.rgb * a.a, b.rgb * b.a, t) / max(alpha, 0.001);
    rgb += edge * alpha * vec3(0.7, 0.85, 1.0) * 1.3;

    gl_FragColor = vec4(rgb, alpha);
    #include <colorspace_fragment>
  }
`;

function Figure({ progress, onReady }) {
  const [photo, toon] = useLoader(TextureLoader, ['/me-photo.webp', '/me-toon.webp']);
  const { viewport } = useThree();
  const group = useRef();
  const material = useRef();
  const notified = useRef(false);

  const uniforms = useMemo(() => {
    photo.colorSpace = SRGBColorSpace;
    toon.colorSpace = SRGBColorSpace;
    return { uPhoto: { value: photo }, uToon: { value: toon }, uProgress: { value: 0 } };
  }, [photo, toon]);

  // Mantém a proporção 3:4 das imagens, cabendo na tela.
  const h = Math.min(viewport.height * 0.88, (viewport.width * 0.95) / 0.75);

  useFrame((state, dt) => {
    const u = material.current.uniforms.uProgress;
    u.value = MathUtils.damp(u.value, progress.current, 4, dt);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.12, 4, dt);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.06, 4, dt);
    if (!notified.current) { notified.current = true; onReady(); }
  });

  return (
    <group ref={group}>
      {/* Base da figura rente (um pouco abaixo) do fim da tela, para não aparecer o corte da foto */}
      <mesh position={[0, -viewport.height / 2 + h * 0.47, 0]} scale={[h * 0.75, h, 1]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent />
      </mesh>
    </group>
  );
}

export default function Scene({ progress, active, onReady }) {
  return (
    <Canvas flat dpr={[1, 2]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 5], fov: 35 }} gl={{ alpha: true, antialias: true }}>
      <Figure progress={progress} onReady={onReady} />
    </Canvas>
  );
}
