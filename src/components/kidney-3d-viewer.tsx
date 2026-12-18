import { Suspense, useMemo, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import {
  useGLTF,
  OrbitControls,
  Html,
} from "@react-three/drei"
import * as THREE from "three"
import { motion } from "framer-motion"

function KidneyModel() {
  const { scene } = useGLTF("/image/models/kidney.glb")

  const model = useMemo(() => {
    const cloned = scene.clone(true)

    const box = new THREE.Box3().setFromObject(cloned)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxDimension = Math.max(size.x, size.y, size.z)

    cloned.position.sub(center)

    const scale = 2.8 / maxDimension
    cloned.scale.multiplyScalar(scale)

    return cloned
  }, [scene])

  const groupRef = useRef<THREE.Group>(null)

  return (
    <group ref={groupRef}>
      <primitive object={model} />
    </group>
  )
}

function ModelLoader() {
  return (
    <Html center>
      <div className="whitespace-nowrap rounded-xl border border-teal-300/20 bg-[#092431]/90 px-5 py-3 text-sm text-teal-100 shadow-xl backdrop-blur-xl">
        Preparing kidney model...
      </div>
    </Html>
  )
}

export default function Kidney3DViewer() {
  return (
    <section className="relative w-full overflow-hidden rounded-[2rem] border border-teal-200/15 bg-[#071e2b] shadow-2xl shadow-teal-950/20">

      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(13,148,136,0.28),transparent_58%)]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:42px_42px]" />

      {/* Viewer heading */}
      <div className="relative z-10 px-5 pt-8 text-center md:pt-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-teal-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Interactive Anatomy
        </span>

        <h2 className="mt-5 text-2xl font-bold text-white md:text-3xl">
          Explore the Human Kidney
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
          Discover the three-dimensional structure of the kidney.
          Rotate the model to explore it from different angles.
        </p>
      </div>

      {/* 3D model */}
      <div className="relative h-[460px] w-full md:h-[570px]">
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 38 }}
          dpr={[1, 2]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
        >
          <Suspense fallback={<ModelLoader />}>
            <ambientLight intensity={1.5} />

            <directionalLight
              position={[5, 5, 5]}
              intensity={2.4}
            />

            <directionalLight
              position={[-5, 2, -4]}
              intensity={1.4}
              color="#5eead4"
            />

            <pointLight
              position={[0, -2, 3]}
              intensity={1.5}
              color="#14b8a6"
            />

            <KidneyModel />

           <OrbitControls
  enableDamping
  dampingFactor={0.06}
  enablePan={false}
  enableZoom
  enableRotate
  autoRotate
  autoRotateSpeed={1.2}
  minDistance={2.8}
  maxDistance={7}
  rotateSpeed={0.8}
/>
          </Suspense>
        </Canvas>

        {/* Viewer corner labels */}
        <div className="pointer-events-none absolute left-5 top-5 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs text-teal-100 backdrop-blur-md">
          3D Kidney Model
        </div>

        <div className="pointer-events-none absolute right-5 top-5 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs text-slate-200 backdrop-blur-md">
          Interactive View
        </div>

        {/* Bottom instruction */}
        <div className="pointer-events-none absolute bottom-5 left-0 right-0 flex justify-center">
          <div className="rounded-full border border-teal-200/20 bg-[#071e2b]/80 px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-100 backdrop-blur-lg md:text-xs">
            Drag to rotate <span className="mx-2 text-teal-400">·</span>
            Scroll to zoom
          </div>
        </div>
      </div>

      {/* Footer information */}
      <div className="relative z-10 border-t border-white/10 px-5 py-5 text-center">
        <p className="text-xs leading-6 text-slate-400">
          An educational 3D visualization of kidney anatomy.
          The model is intended for learning and general awareness.
        </p>
      </div>
    </section>
  )
}

useGLTF.preload("/image/models/kidney.glb")