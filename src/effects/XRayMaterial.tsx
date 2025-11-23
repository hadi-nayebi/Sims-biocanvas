import { shaderMaterial } from '@react-three/drei'
import { extend } from '@react-three/fiber'
import { Color, Vector3 } from 'three'

export const XRayMaterial = shaderMaterial(
    {
        uColor: new Color(0.0, 0.0, 0.0),
        uRimColor: new Color(1.0, 1.0, 1.0),
        uRimPower: 2.0,
        uRimIntensity: 1.0,
        uCursor: new Vector3(1000, 1000, 1000), // Far away by default
        uRadius: 10.0,
    },
    // Vertex Shader
    `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec3 vWorldPosition;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      
      vViewPosition = -mvPosition.xyz;
      vWorldPosition = worldPosition.xyz;
      
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
    // Fragment Shader
    `
    uniform vec3 uColor;
    uniform vec3 uRimColor;
    uniform float uRimPower;
    uniform float uRimIntensity;
    uniform vec3 uCursor;
    uniform float uRadius;

    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec3 vWorldPosition;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      
      // Fresnel Rim
      float rim = 1.0 - max(dot(viewDir, normal), 0.0);
      rim = pow(rim, uRimPower);
      
      vec3 color = uColor + uRimColor * rim * uRimIntensity;
      
      // X-Ray Hole
      float dist = distance(vWorldPosition, uCursor);
      float alpha = 1.0;
      
      // Smooth transition for the hole
      float edge = 2.0; // Soft edge
      float hole = smoothstep(uRadius, uRadius + edge, dist);
      
      // Inside the hole, alpha is low (0.1), outside it's high (1.0)
      // We mix between 0.1 and 1.0 based on 'hole' value
      alpha = mix(0.1, 1.0, hole);
      
      gl_FragColor = vec4(color, alpha);
    }
  `
)

extend({ XRayMaterial })

declare global {
    namespace JSX {
        interface IntrinsicElements {
            xRayMaterial: any
        }
    }
}
