import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import { useControls } from 'leva'
import { PostProcessing } from '../effects/PostProcessing'

export const Scene = ({ children }: { children: React.ReactNode }) => {
    const { bgColor, ambientIntensity } = useControls('Scene', {
        bgColor: '#111111',
        ambientIntensity: { value: 0.5, min: 0, max: 2 },
    })

    return (
        <>
            <color attach="background" args={[bgColor]} />

            <PerspectiveCamera makeDefault position={[0, 0, 20]} fov={50} />
            <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} />

            <ambientLight intensity={ambientIntensity} />
            <directionalLight position={[10, 10, 10]} intensity={1} castShadow />
            <Environment preset="city" />

            {children}
            <PostProcessing />
        </>
    )
}
