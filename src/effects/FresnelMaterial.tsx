import { shaderMaterial } from '@react-three/drei'
import { extend } from '@react-three/fiber'
import { Color } from 'three'

export const FresnelMaterial = shaderMaterial(
    {
        uColor: new Color(0.0, 0.0, 0.0),
        uRimColor: new Color(1.0, 1.0, 1.0),
        uRimPower: 2.0,
        uRimIntensity: 1.0,
    },
    // Vertex Shader
    `
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
    // Fragment Shader
    `
    uniform vec3 uColor;
    uniform vec3 uRimColor;
    uniform float uRimPower;
    uniform float uRimIntensity;

    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      
      float rim = 1.0 - max(dot(viewDir, normal), 0.0);
      rim = pow(rim, uRimPower);
      
      vec3 color = uColor + uRimColor * rim * uRimIntensity;
      
      gl_FragColor = vec4(color, 1.0);
    }
  `
)

extend({ FresnelMaterial })

declare global {
    namespace JSX {
        interface IntrinsicElements {
            fresnelMaterial: any
        }
    }
}
