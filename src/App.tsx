import { Canvas } from '@react-three/fiber'
import { Leva, useControls } from 'leva'
import { Scene } from './components/Scene'
import { ProteinSoup } from './components/ProteinSoup'
import { InstancedProteinSoup } from './components/InstancedProteinSoup'
import { CellWall } from './components/CellWall'
import { Cytoplasm } from './components/Cytoplasm'
import { PDBProtein } from './components/PDBProtein'
import { HUDScaleBar } from './components/HUDScaleBar'

import { UI } from './components/UI'

function App() {
  const { scene, count, range, type, pdbId, detail } = useControls('Simulation', {
    scene: { options: ['soup', 'instanced', 'cellwall', 'cytoplasm', 'pdb'] },
    count: { value: 50, min: 10, max: 500, step: 10, render: (get) => get('scene') === 'soup' },
    range: { value: 20, min: 5, max: 50, step: 1, render: (get) => get('scene') === 'soup' },
    type: { options: ['sphere', 'ribbon', 'surface', 'artistic'], render: (get) => get('scene') === 'soup' },
    pdbId: { value: '7MS0', render: (get) => get('scene') === 'pdb' },
    detail: { value: 0.5, min: 0, max: 1, step: 0.1, render: (get) => get('scene') === 'pdb' },
  })

  return (
    <>
      <Leva collapsed />
      <UI />
      <Canvas shadows dpr={[1, 2]}>
        <Scene>
          {scene === 'soup' && <ProteinSoup count={count} range={range} type={type as any} />}
          {scene === 'instanced' && <InstancedProteinSoup />}
          {scene === 'cellwall' && <CellWall />}
          {scene === 'cytoplasm' && <Cytoplasm />}
          {scene === 'pdb' && <PDBProtein pdbId={pdbId} detail={detail} />}
          <HUDScaleBar />
        </Scene>
      </Canvas>
    </>
  )
}

export default App

