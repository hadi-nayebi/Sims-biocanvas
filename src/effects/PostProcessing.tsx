import { EffectComposer, Bloom, DepthOfField, Noise, Vignette } from '@react-three/postprocessing'
import { useControls } from 'leva'

export const PostProcessing = () => {
    const { enabled, bloomIntensity, dofFocus, noiseOpacity } = useControls('Effects', {
        enabled: true,
        bloomIntensity: { value: 1.5, min: 0, max: 5 },
        dofFocus: { value: 0.0, min: 0, max: 1 },
        noiseOpacity: { value: 0.05, min: 0, max: 0.5 },
    })

    if (!enabled) return null

    return (
        <EffectComposer>
            <Bloom luminanceThreshold={0.8} mipmapBlur intensity={bloomIntensity} />
            <DepthOfField target={[0, 0, dofFocus]} focalLength={0.02} bokehScale={10} height={480} />
            <Noise opacity={noiseOpacity} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
    )
}
