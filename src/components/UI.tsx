import { useState, useRef } from 'react'

export const UI = () => {
    const [recording, setRecording] = useState(false)
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])

    const handleScreenshot = () => {
        const canvas = document.querySelector('canvas')
        if (canvas) {
            const link = document.createElement('a')
            link.setAttribute('download', 'biocanvas-snap.png')
            link.setAttribute('href', canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream'))
            link.click()
        }
    }

    const handleRecord = () => {
        const canvas = document.querySelector('canvas')
        if (!canvas) return

        if (recording) {
            // Stop recording
            if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
                mediaRecorderRef.current.stop()
            }
            setRecording(false)
        } else {
            // Start recording
            const stream = canvas.captureStream(60)
            const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' })

            mediaRecorderRef.current = mediaRecorder
            chunksRef.current = []

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data)
                }
            }

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' })
                const url = URL.createObjectURL(blob)
                const link = document.createElement('a')
                link.href = url
                link.download = 'biocanvas-recording.webm'
                link.click()
                URL.revokeObjectURL(url)
            }

            mediaRecorder.start()
            setRecording(true)
        }
    }

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '2rem',
            boxSizing: 'border-box'
        }}>
            <div style={{
                color: 'white',
                fontFamily: 'Inter, sans-serif',
                textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}>
                <h1 style={{ margin: 0, fontSize: '3rem', fontWeight: 200 }}>BioCanvas</h1>
                <p style={{ margin: 0, opacity: 0.7 }}>Macromolecular Art Simulation</p>
            </div>

            <div style={{
                pointerEvents: 'auto',
                display: 'flex',
                gap: '1rem',
                alignSelf: 'flex-start'
            }}>
                <button
                    onClick={handleScreenshot}
                    style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '0.8rem 1.5rem',
                        borderRadius: '2rem',
                        cursor: 'pointer',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                >
                    📸 Screenshot
                </button>
                <button
                    onClick={handleRecord}
                    style={{
                        background: recording ? 'rgba(255, 50, 50, 0.4)' : 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        padding: '0.8rem 1.5rem',
                        borderRadius: '2rem',
                        cursor: 'pointer',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                    onMouseOver={(e) => !recording && (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
                    onMouseOut={(e) => !recording && (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)')}
                >
                    {recording ? '⏹ Stop Recording' : '🎥 Record Video'}
                </button>
            </div>
        </div>
    )
}

