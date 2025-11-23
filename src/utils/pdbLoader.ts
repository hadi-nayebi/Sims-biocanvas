


export interface Atom {
    x: number
    y: number
    z: number
    element: string
    name: string
    residueName: string
    residueSeq: number
}

export interface PDBData {
    atoms: Atom[]
    backbone: Atom[]
}

export const parsePDB = (pdbText: string): PDBData => {
    const atoms: Atom[] = []
    const backbone: Atom[] = []
    const lines = pdbText.split('\n')

    for (const line of lines) {
        if (line.startsWith('ATOM') || line.startsWith('HETATM')) {
            const name = line.substring(12, 16).trim()
            const residueName = line.substring(17, 20).trim()
            const residueSeq = parseInt(line.substring(22, 26))
            const x = parseFloat(line.substring(30, 38))
            const y = parseFloat(line.substring(38, 46))
            const z = parseFloat(line.substring(46, 54))
            const element = line.substring(76, 78).trim()

            const atom: Atom = { x, y, z, element, name, residueName, residueSeq }
            atoms.push(atom)

            if (name === 'CA') {
                backbone.push(atom)
            }
        }
    }

    return { atoms, backbone }
}

export const fetchPDB = async (pdbId: string): Promise<PDBData> => {
    const response = await fetch(`https://files.rcsb.org/download/${pdbId}.pdb`)
    if (!response.ok) {
        throw new Error(`Failed to fetch PDB: ${pdbId}`)
    }
    const text = await response.text()
    return parsePDB(text)
}

