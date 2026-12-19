import { useState, useRef, useCallback, Suspense, useMemo, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import {
  useGLTF,
  Sky,
  OrbitControls,
} from "@react-three/drei"
import * as THREE from "three"
import { useReducedMotion } from "framer-motion"

type Locale = "en" | "ne"

interface AdvancedKidneyVisualizationProps {
  locale?: Locale
}

const kidneyModelUrl = "/image/models/kidney.glb"

interface KidneyModelProps {
  reducedMotion: boolean | null
  isInteracting: boolean
}

const KidneyModel: React.FC<KidneyModelProps> = ({ reducedMotion, isInteracting }) => {
  const { scene } = useGLTF(kidneyModelUrl)
  const groupRef = useRef<THREE.Group>(null)

  const model = useMemo(() => {
    if (!scene) return null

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

  if (!model) return null

  return (
    <group ref={groupRef}>
      <primitive object={model} />
      <OrbitControls
        enableDamping
        dampingFactor={0.06}
        enablePan={reducedMotion || isInteracting ? false : true}
        enableZoom={!reducedMotion}
        enableRotate={!reducedMotion || isInteracting}
        autoRotate={!reducedMotion && !isInteracting}
        autoRotateSpeed={0.8}
        minDistance={2.8}
        maxDistance={7}
        rotateSpeed={0.8}
      />
    </group>
  )
}

export const AdvancedKidneyVisualization: React.FC<AdvancedKidneyVisualizationProps> = ({
  locale = "en",
}) => {
  const [isInteracting, setIsInteracting] = useState(false)
  const reducedMotion = useReducedMotion()

  const handlePointerDown = useCallback(() => setIsInteracting(true), [])
  const handlePointerUp = useCallback(() => setIsInteracting(false), [])

  const locales = {
    eyebrow: locale === "ne" ? "परामर्श स्थानहरू" : "CONSULTATION LOCATIONS",
    heading: locale === "ne" ? "डा. सिंहलाई कहाँ भेट्ने?" : "Where to Find Dr. Singh",
    subheading: locale === "ne" ? "विशेषज्ञ मिर्गौला उपचार" : "Expert Kidney Care",
    description: locale === "ne"
      ? "किडनीको तीनआयामी संरचना र विभिन्न कोणबाट यसलाई अन्वेषण गर्नुहोस्।"
      : "Discover the three-dimensional structure of the kidney. Rotate the model to explore it from different angles.",
    explore: locale === "ne" ? "अन्वेषण" : "Explore",
  }

  // Track model rotation for care principle highlighting
  const [rotationProgress, setRotationProgress] = useState(0)

  useEffect(() => {
    let animationId: number

    const animate = () => {
      // Rotate model slowly for visual interest
      if (!reducedMotion && !isInteracting) {
        // Update rotation progress based on time
        setRotationProgress((prev) => prev + 0.005)
      }
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [reducedMotion, isInteracting])

  // Highlight care principle based on model rotation
  const carePrincipleIndex = Math.floor(rotationProgress * 3) % 3

  return (
    <>
      <section className="relative mt-24 bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200/50">
        <div className="pointer-events-none absolute inset-0">
          <div className="opacity-[0.08] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500" />
          <div className="opacity-[0.05] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-emerald-500" />
        </div>

        <div className="relative w-full overflow-hidden h-[450px]">
          <Canvas
            camera={{ position: [0, 0, 4.2], fov: 38 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={1.5} />
              <Sky
                sunPosition={[100, -10, -10]}
              />
              <directionalLight position={[5, 5, 5]} intensity={2.4} />
              <directionalLight position={[-5, 2, -4]} intensity={1.4} color="#5eead4" />
              <pointLight position={[0, -2, 3]} intensity={1.5} color="#14b8a6" />

              <KidneyModel reducedMotion={reducedMotion} isInteracting={isInteracting} />
            </Suspense>
          </Canvas>

          <div className="pointer-events-none absolute left-5 top-5 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs text-teal-100 backdrop-blur-md">
            {locales.explore} Anatomy
          </div>

          <div className="pointer-events-none absolute right-5 top-5 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs text-slate-200 backdrop-blur-md">
            Interactive View
          </div>

          <div className="pointer-events-none absolute bottom-5 left-0 right-0 flex justify-center">
            <div className="rounded-full border border-teal-200/20 bg-[#071e2b]/80 px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-100 backdrop-blur-lg md:text-xs">
              {reducedMotion ? "Click to interact" : "Drag to rotate · Scroll to zoom"}
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 px-5 py-5 text-center bg-[#071e2b]/90">
            <p className="text-xs leading-6 text-slate-300">
              {locale === "ne"
                ? "शिक्षण र सामान्य जागरूकताका लागि मिर्गौला एनाटॉमीको एक शैक्षणिक 3D दृश्यीकरण।"
                : "An educational 3D visualization of kidney anatomy. The model is intended for learning and general awareness."}
            </p>
          </div>
        </div>
      </section>

      {/* Care principle highlight connected to model rotation */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <div className="flex justify-center gap-8 pt-6">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className={`rounded-xl border ${
                index === carePrincipleIndex
                  ? "border-emerald-500/50 bg-emerald-500/10"
                  : "border-slate-200/20 bg-slate-200/5"
                } transition-colors duration-700 ease-out cursor-pointer hover:border-2`}
              onClick={() => {
                // Scroll to principle section on click
                const element = document.getElementById(`principle-${index + 1}`)
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              <div className="text-[20px]">{["Comprehensive", "Personalized", "Ongoing"][index]}</div>
              <div className="text-xs text-slate-500 mt-1">{["Evaluation", "Treatment", "Monitoring"][index]}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

if (typeof window !== "undefined") {
  useGLTF.preload(kidneyModelUrl)
}