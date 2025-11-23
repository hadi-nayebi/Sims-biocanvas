import { useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { Vector3 } from 'three'

export const HUDScaleBar = () => {
    const { camera, size } = useThree()
    const barRef = useRef<HTMLDivElement>(null)
    const labelRef = useRef<HTMLDivElement>(null)

    useFrame(() => {
        if (!barRef.current || !labelRef.current) return

        // Calculate scale
        // We want to know how many world units (Angstroms) correspond to the bar's pixel width
        // Let's fix the bar width to 100px
        const barWidthPx = 100

        // Get two points in world space that are 100px apart on screen
        // Center of screen
        const p1 = new Vector3(0, 0, 0)
        p1.unproject(camera)

        // 100px to the right
        // Normalized device coordinates: -1 to 1
        // 100px / width * 2



        // Better approach:
        // Project a world unit vector to screen space and measure distance
        // Or: Calculate distance per pixel at the target depth (0,0,0)

        // Let's assume the protein is at (0,0,0).
        // Distance from camera to target
        const distance = camera.position.distanceTo(new Vector3(0, 0, 0))

        // Field of view calculation for PerspectiveCamera
        // visible_height = 2 * tan(fov / 2) * distance
        // visible_width = visible_height * aspect

        // @ts-ignore
        const vFOV = (camera.fov * Math.PI) / 180
        const visibleHeight = 2 * Math.tan(vFOV / 2) * distance
        const visibleWidth = visibleHeight * (size.width / size.height)

        // World units per pixel
        const unitsPerPixel = visibleWidth / size.width

        // World units for 100px
        const worldUnits = unitsPerPixel * barWidthPx

        // Format label
        // If < 10, show 1 decimal. If > 10, show integer.
        // Units: Angstroms
        let label = `${worldUnits.toFixed(1)} Å`
        if (worldUnits > 10) label = `${Math.round(worldUnits)} Å`

        // Optional: Convert to nm if > 100 Å
        if (worldUnits > 100) {
            label = `${(worldUnits / 10).toFixed(1)} nm`
        }

        labelRef.current.innerText = label
    })

    return (
        <Html fullscreen style={{ pointerEvents: 'none' }}>
            <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                pointerEvents: 'none',
                zIndex: 1000
            }}>
                <div ref={labelRef} style={{
                    color: 'white',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    marginBottom: '4px',
                    textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                }}>
                    50 Å
                </div>
                <div ref={barRef} style={{
                    width: '100px',
                    height: '4px',
                    backgroundColor: 'white',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.5)',
                    borderRadius: '2px'
                }} />
            </div>
        </Html>
    )
}
