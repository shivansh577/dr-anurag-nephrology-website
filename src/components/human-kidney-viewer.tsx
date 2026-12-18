import { Suspense, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useGLTF, Html } from "@react-three/drei"
import * as THREE from "three"

function HumanKidneyModel() {
  const { scene } = useGLTF("/image/models/human_kidney.glb")
  const groupRef = useRef<THREE.Group>(null)

  const model = useMemo(() => {
    const cloned = scene.clone(true)

    const box = new THREE.Box3().setFromObject(cloned)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxDimension = Math.max(size.x, size.y, size.z)

    cloned.position.sub(center)
    cloned.scale.multiplyScalar(2.8 / maxDimension)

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

function ModelLoader() {
  return (
    <Html center>
      <div className="whitespace-nowrap rounded-xl border border-teal-300/20 bg-[#092431]/90 px-4 py-3 text-sm text-teal-100">
        Loading kidney anatomy...
      </div>
    </Html>
  )
}

export default function HumanKidneyViewer() {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 38 }}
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

          <HumanKidneyModel />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload("/image/models/human_kidney.glb")