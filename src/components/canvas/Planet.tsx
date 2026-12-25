import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Preload, useGLTF, Stars } from '@react-three/drei'
import * as THREE from 'three'
import CanvasLoader from './CanvasLoader'

function PlanetModel() {
  const planet = useGLTF('/planet/scene.gltf')
  return <primitive object={planet.scene} scale={2.5} position-y={0} rotation-y={0} />
}

// Fresnel rim glow — re-lit for the Spatial Editorial identity: pale xenon lime
function Atmosphere() {
  return (
    <mesh scale={3.05}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        transparent
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={{ glowColor: { value: new THREE.Color('#e4ff9e') } }}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vPosition = mv.xyz;
            gl_Position = projectionMatrix * mv;
          }
        `}
        fragmentShader={`
          varying vec3 vNormal;
          varying vec3 vPosition;
          uniform vec3 glowColor;
          void main() {
            vec3 viewDir = normalize(-vPosition);
            float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 3.4);
            gl_FragColor = vec4(glowColor, fresnel * 0.75);
          }
        `}
      />
    </mesh>
  )
}

function Rig() {
  return (
    <>
      {/* xenon rig — white key, lime rim, cool fill */}
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#f2f0ea', '#101012', 0.65]} />
      <directionalLight position={[5, 3, 5]} intensity={2.3} color="#ffffff" />
      <pointLight position={[-6, 2, -3]} intensity={2.2} color="#ccff00" distance={40} />
      <pointLight position={[4, -3, 2]} intensity={1.1} color="#9db4ff" distance={30} />

      {/* depth starfield behind the globe */}
      <Stars radius={80} depth={50} count={2200} factor={4} saturation={0} fade speed={0.6} />

      <Atmosphere />
      <PlanetModel />
    </>
  )
}

export default function Planet() {
  return (
    <Canvas
      shadows
      frameloop="always"
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      camera={{ fov: 42, near: 0.1, far: 300, position: [-3.5, 2.2, 7.5] }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.6}
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Rig />
        <Preload all />
      </Suspense>
    </Canvas>
  )
}

useGLTF.preload('/planet/scene.gltf')
