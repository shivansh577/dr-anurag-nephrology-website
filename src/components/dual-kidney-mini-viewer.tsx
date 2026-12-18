import { Suspense, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useGLTF, Html } from "@react-three/drei"
import * as THREE from "three"

function TwoKidneyModel() {
  const { scene } = useGLTF("/image/models/human_kidney.glb")
  const groupRef = useRef<THREE.Group>(null)

  const model = useMemo(() => {
    const cloned = scene.clone(true)
    const box = new THREE.Box3().setFromObject(cloned)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxDimension = Math.max(size.x, size.y, size.z)

    cloned.position.sub(center)
    cloned.scale.multiplyScalar(2.1 / maxDimension)

    return cloned
  }, [scene])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      <primitive object={model} />
    </group>
  )
}

export default function DualKidneyMiniViewer() {
  return (
    <div className="relative h-[210px] w-[230px] overflow-hidden rounded-3xl border border-teal-200/20 bg-[#092431]/90 shadow-2xl shadow-teal-950/30 backdrop-blur-xl sm:h-[250px] sm:w-[280px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(20,184,166,0.22),transparent_70%)]" />

      <div className="relative z-10 px-4 pt-4 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-200">
          Kidney Anatomy
        </p>
      </div>

      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense
          fallback={
            <Html center>
              <span className="whitespace-nowrap text-xs text-teal-100">
                Loading model...
              </span>
            </Html>
          }
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} />
          <directionalLight
            position={[-4, 2, -3]}
            intensity={1.2}
            color="#5eead4"
          />
          <TwoKidneyModel />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-0 right-0 text-center text-[9px] font-semibold uppercase tracking-widest text-teal-200/80">
        Auto-rotating 3D model
      </div>
    </div>
  )
}

useGLTF.preload("/image/models/human_kidney.glb")