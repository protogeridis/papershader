import { framer } from "framer-plugin"
import { useState, useCallback } from "react"
import {
    MeshGradient,
    NeuroNoise,
    Waves,
    PerlinNoise,
    GrainGradient,
    Voronoi,
    DotGrid,
    Metaballs,
    SimplexNoise,
    Swirl,
    LiquidMetal,
} from "@paper-design/shaders-react"
import "./App.css"

const SHADER_TYPES = [
    { id: "meshGradient", name: "Mesh Gradient", component: MeshGradient },
    { id: "neuroNoise", name: "Neuro Noise", component: NeuroNoise },
    { id: "waves", name: "Waves", component: Waves },
    { id: "perlinNoise", name: "Perlin Noise", component: PerlinNoise },
    { id: "grainGradient", name: "Grain Gradient", component: GrainGradient },
    { id: "voronoi", name: "Voronoi", component: Voronoi },
    { id: "dotGrid", name: "Dot Grid", component: DotGrid },
    { id: "metaballs", name: "Metaballs", component: Metaballs },
    { id: "simplexNoise", name: "Simplex Noise", component: SimplexNoise },
    { id: "swirl", name: "Swirl", component: Swirl },
    { id: "liquidMetal", name: "Liquid Metal", component: LiquidMetal },
]

// Default values for each shader type (matching https://shaders.paper.design)
const SHADER_DEFAULTS: Record<string, Record<string, unknown>> = {
    meshGradient: {
        colors: ["#cc3333", "#cc9933", "#99cc33", "#33cc33"],
        speed: 1,
        scale: 1,
        distortion: 0.8,
        swirl: 0.1,
    },
    neuroNoise: {
        colorFront: "#ffffff",
        colorMid: "#47a6ff",
        colorBack: "#000000",
        speed: 1,
        scale: 1,
        brightness: 0.05,
        contrast: 0.3,
    },
    waves: {
        colorBack: "#000000",
        colorFront: "#ffbb00",
        speed: 0,
        scale: 0.6,
        amplitude: 0.5,
        frequency: 0.5,
        spacing: 1.2,
        proportion: 0.1,
        softness: 0,
        waveShape: 0,
    },
    perlinNoise: {
        colorBack: "#632ad5",
        colorFront: "#fccff7",
        speed: 0.5,
        scale: 1,
        proportion: 0.35,
        softness: 0.1,
        octaveCount: 1,
        persistence: 1,
        lacunarity: 1.5,
    },
    grainGradient: {
        colors: ["#cc3333", "#cc9933", "#99cc33", "#33cc33"],
        colorBack: "#000000",
        speed: 1,
        scale: 1,
        softness: 0.5,
        intensity: 0.5,
        noise: 0.25,
        grainShape: "corners",
    },
    voronoi: {
        colors: ["#cc3333", "#cc9933"],
        colorGlow: "#ffffff",
        colorGap: "#2e0000",
        speed: 0.5,
        scale: 0.5,
        stepsPerColor: 3,
        distortion: 0.4,
        gap: 0.04,
        glow: 0,
    },
    dotGrid: {
        colorBack: "#000000",
        colorFill: "#ffffff",
        colorStroke: "#ffaa00",
        scale: 1,
        dotShape: "circle",
        size: 2,
        gapX: 32,
        gapY: 32,
        strokeWidth: 0,
        sizeRange: 0,
        opacityRange: 0,
    },
    metaballs: {
        colors: ["#cc3333", "#cc9933", "#99cc33", "#33cc33", "#33cc99"],
        colorBack: "#000000",
        speed: 1,
        scale: 1,
        count: 10,
        size: 0.83,
    },
    simplexNoise: {
        colors: ["#cc3333", "#cc9933", "#99cc33", "#33cc33", "#33cc99"],
        speed: 0.5,
        scale: 0.6,
        stepsPerColor: 2,
        softness: 0,
    },
    swirl: {
        colors: ["#cc3333", "#cc9933", "#99cc33"],
        colorBack: "#330000",
        speed: 0.32,
        scale: 1,
        bandCount: 4,
        twist: 0.1,
        center: 0.2,
        proportion: 0.5,
        softness: 0,
        noise: 0.2,
        noiseFrequency: 0.4,
    },
    liquidMetal: {
        colorBack: "#aaaaac",
        colorTint: "#ffffff",
        speed: 1,
        scale: 0.6,
        metalShape: "diamond",
        repetition: 2,
        softness: 0.1,
        shiftRed: 0.3,
        shiftBlue: 0.3,
        distortion: 0.07,
        contour: 0.4,
        angle: 70,
    },
}

framer.showUI({
    position: "top right",
    width: 280,
    height: 400,
})

export function App() {
    const [selectedShader, setSelectedShader] = useState("meshGradient")
    const [isInserting, setIsInserting] = useState(false)

    const ShaderComponent = SHADER_TYPES.find(s => s.id === selectedShader)?.component || MeshGradient
    const defaults = SHADER_DEFAULTS[selectedShader] || SHADER_DEFAULTS.meshGradient

    const shaderProps = {
        style: { width: "100%", height: "100%" },
        ...defaults,
    }

    const handleInsert = useCallback(async () => {
        setIsInserting(true)
        try {
            const code = generateShaderCode(selectedShader)

            const canCreate = framer.isAllowedTo("createCodeFile")
            if (!canCreate) {
                framer.notify("Please grant code file creation permission")
                setIsInserting(false)
                return
            }

            const codeFile = await framer.createCodeFile("PaperShader", code)
            const componentExport = codeFile.exports.find(exp => exp.type === "component")

            if (!componentExport || componentExport.type !== "component") {
                throw new Error("No component export found")
            }

            const insertURL = (componentExport as { insertURL: string }).insertURL
            if (!insertURL) {
                throw new Error("No insertURL found")
            }

            const canInsert = framer.isAllowedTo("addComponentInstance")
            if (!canInsert) {
                framer.notify("Component created! Drag it from Assets panel")
                setIsInserting(false)
                return
            }

            const node = await framer.addComponentInstance({
                url: insertURL,
            })

            if (framer.isAllowedTo("Node.setAttributes")) {
                await node.setAttributes({
                    width: "400px" as `${number}px`,
                    height: "400px" as `${number}px`,
                })
            }

            framer.notify("Shader inserted!")
        } catch (error) {
            console.error("Insert failed:", error)
            framer.notify("Failed to insert. Check console for details.")
        }
        setIsInserting(false)
    }, [selectedShader])

    return (
        <main style={{ padding: "12px" }}>
            {/* Shader Type */}
            <select
                value={selectedShader}
                onChange={(e) => setSelectedShader(e.target.value)}
                style={{ width: "100%", marginBottom: "12px" }}
            >
                {SHADER_TYPES.map((shader) => (
                    <option key={shader.id} value={shader.id}>
                        {shader.name}
                    </option>
                ))}
            </select>

            {/* Preview */}
            <div
                style={{
                    width: "100%",
                    height: "280px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    marginBottom: "12px",
                    border: "1px solid rgba(255,255,255,0.1)",
                }}
            >
                <ShaderComponent {...shaderProps} />
            </div>

            {/* Insert Button */}
            <button
                className="framer-button-primary"
                onClick={handleInsert}
                disabled={isInserting}
                style={{ width: "100%", padding: "12px" }}
            >
                {isInserting ? "Inserting..." : "Insert Shader"}
            </button>

            <p style={{ marginTop: "12px", fontSize: "10px", opacity: 0.4, textAlign: "center" }}>
                Powered by @paper-design/shaders
            </p>
        </main>
    )
}

function generateShaderCode(shaderType: string): string {
    const defaults = SHADER_DEFAULTS[shaderType] || SHADER_DEFAULTS.meshGradient

    return `import { addPropertyControls, ControlType } from "framer"
import {
    MeshGradient,
    NeuroNoise,
    Waves,
    PerlinNoise,
    GrainGradient,
    Voronoi,
    DotGrid,
    Metaballs,
    SimplexNoise,
    Swirl,
    LiquidMetal,
} from "https://esm.sh/@paper-design/shaders-react@0.0.71?external=react"

const SHADERS = {
    meshGradient: MeshGradient,
    neuroNoise: NeuroNoise,
    waves: Waves,
    perlinNoise: PerlinNoise,
    grainGradient: GrainGradient,
    voronoi: Voronoi,
    dotGrid: DotGrid,
    metaballs: Metaballs,
    simplexNoise: SimplexNoise,
    swirl: Swirl,
    liquidMetal: LiquidMetal,
}

/**
 * @framerIntrinsicWidth 400
 * @framerIntrinsicHeight 400
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function PaperShader(props) {
    const ShaderComponent = SHADERS[props.shaderType] || MeshGradient
    const shaderProps = getShaderProps(props)

    return (
        <ShaderComponent
            {...shaderProps}
            style={{ width: "100%", height: "100%" }}
        />
    )
}

function getShaderProps(props) {
    const { shaderType, speed, scale, rotation, offsetX, offsetY } = props
    const common = { speed, scale, rotation, offsetX, offsetY }

    switch (shaderType) {
        case "meshGradient":
            return {
                ...common,
                colors: [props.color1, props.color2, props.color3, props.color4].filter(Boolean),
                distortion: props.distortion,
                swirl: props.swirl,
            }
        case "neuroNoise":
            return {
                ...common,
                colorFront: props.colorFront,
                colorMid: props.colorMid,
                colorBack: props.colorBack,
                brightness: props.brightness,
                contrast: props.contrast,
            }
        case "waves":
            return {
                ...common,
                colorBack: props.colorBack,
                colorFront: props.colorFront,
                amplitude: props.amplitude,
                frequency: props.frequency,
                spacing: props.spacing,
                proportion: props.proportion,
                softness: props.softness,
                shape: props.shape,
            }
        case "perlinNoise":
            return {
                ...common,
                colorBack: props.colorBack,
                colorFront: props.colorFront,
                proportion: props.proportion,
                softness: props.softness,
                octaveCount: props.octaveCount,
                persistence: props.persistence,
                lacunarity: props.lacunarity,
            }
        case "grainGradient":
            return {
                ...common,
                colors: [props.color1, props.color2, props.color3, props.color4].filter(Boolean),
                colorBack: props.colorBack,
                softness: props.softness,
                intensity: props.intensity,
                noise: props.noise,
                shape: props.grainShape,
            }
        case "voronoi":
            return {
                ...common,
                colors: [props.color1, props.color2].filter(Boolean),
                colorGlow: props.colorGlow,
                colorGap: props.colorGap,
                stepsPerColor: props.stepsPerColor,
                distortion: props.voronoiDistortion,
                gap: props.gap,
                glow: props.glow,
            }
        case "dotGrid":
            return {
                scale: props.scale,
                rotation: props.rotation,
                offsetX: props.offsetX,
                offsetY: props.offsetY,
                colorBack: props.colorBack,
                colorFill: props.colorFill,
                colorStroke: props.colorStroke,
                shape: props.dotShape,
                size: props.size,
                gapX: props.gapX,
                gapY: props.gapY,
                strokeWidth: props.strokeWidth,
                sizeRange: props.sizeRange,
                opacityRange: props.opacityRange,
            }
        case "metaballs":
            return {
                ...common,
                colors: [props.color1, props.color2, props.color3, props.color4, props.color5].filter(Boolean),
                colorBack: props.colorBack,
                count: props.count,
                size: props.metaballSize,
            }
        case "simplexNoise":
            return {
                ...common,
                colors: [props.color1, props.color2, props.color3, props.color4, props.color5].filter(Boolean),
                stepsPerColor: props.stepsPerColor,
                softness: props.softness,
            }
        case "swirl":
            return {
                ...common,
                colors: [props.color1, props.color2, props.color3].filter(Boolean),
                colorBack: props.colorBack,
                bandCount: props.bandCount,
                twist: props.twist,
                center: props.center,
                proportion: props.proportion,
                softness: props.softness,
                noise: props.noise,
                noiseFrequency: props.noiseFrequency,
            }
        case "liquidMetal":
            return {
                ...common,
                colorBack: props.colorBack,
                colorTint: props.colorTint,
                shape: props.metalShape,
                repetition: props.repetition,
                softness: props.softness,
                shiftRed: props.shiftRed,
                shiftBlue: props.shiftBlue,
                distortion: props.distortion,
                contour: props.contour,
                angle: props.angle,
            }
        default:
            return common
    }
}

PaperShader.defaultProps = {
    shaderType: "${shaderType}",
    // Common
    speed: ${defaults.speed ?? 1},
    scale: ${defaults.scale ?? 1},
    rotation: 0,
    offsetX: 0,
    offsetY: 0,
    // Colors (multi-color shaders)
    color1: "${(defaults.colors as string[])?.[0] ?? "#cc3333"}",
    color2: "${(defaults.colors as string[])?.[1] ?? "#cc9933"}",
    color3: "${(defaults.colors as string[])?.[2] ?? "#99cc33"}",
    color4: "${(defaults.colors as string[])?.[3] ?? "#33cc33"}",
    color5: "${(defaults.colors as string[])?.[4] ?? "#33cc99"}",
    // Two-color shaders
    colorBack: "${defaults.colorBack ?? "#000000"}",
    colorFront: "${defaults.colorFront ?? "#ffffff"}",
    colorMid: "${defaults.colorMid ?? "#888888"}",
    colorTint: "${defaults.colorTint ?? "#ffffff"}",
    colorGlow: "${defaults.colorGlow ?? "#ffffff"}",
    colorGap: "${defaults.colorGap ?? "#000000"}",
    colorFill: "${defaults.colorFill ?? "#ffffff"}",
    colorStroke: "${defaults.colorStroke ?? "#888888"}",
    // MeshGradient
    distortion: ${defaults.distortion ?? 0.5},
    swirl: ${defaults.swirl ?? 0.5},
    // NeuroNoise
    brightness: ${defaults.brightness ?? 0.5},
    contrast: ${defaults.contrast ?? 0.5},
    // Waves
    amplitude: ${defaults.amplitude ?? 0.5},
    frequency: ${defaults.frequency ?? 1},
    spacing: ${defaults.spacing ?? 1},
    proportion: ${defaults.proportion ?? 0.5},
    softness: ${defaults.softness ?? 0.5},
    shape: ${defaults.waveShape ?? 1},
    // PerlinNoise
    octaveCount: ${defaults.octaveCount ?? 4},
    persistence: ${defaults.persistence ?? 0.5},
    lacunarity: ${defaults.lacunarity ?? 2},
    // GrainGradient
    intensity: ${defaults.intensity ?? 0.5},
    noise: ${defaults.noise ?? 0.5},
    grainShape: "${defaults.grainShape ?? "wave"}",
    // Voronoi
    stepsPerColor: ${defaults.stepsPerColor ?? 1},
    voronoiDistortion: ${defaults.distortion ?? 0.1},
    gap: ${defaults.gap ?? 0.02},
    glow: ${defaults.glow ?? 0.3},
    // DotGrid
    dotShape: "${defaults.dotShape ?? "circle"}",
    size: ${defaults.size ?? 10},
    gapX: ${defaults.gapX ?? 20},
    gapY: ${defaults.gapY ?? 20},
    strokeWidth: ${defaults.strokeWidth ?? 0},
    sizeRange: ${defaults.sizeRange ?? 0},
    opacityRange: ${defaults.opacityRange ?? 0},
    // Metaballs
    count: ${defaults.count ?? 10},
    metaballSize: ${defaults.size ?? 0.5},
    // Swirl
    bandCount: ${defaults.bandCount ?? 5},
    twist: ${defaults.twist ?? 0.5},
    center: ${defaults.center ?? 0.3},
    noiseFrequency: ${defaults.noiseFrequency ?? 0.5},
    // LiquidMetal
    metalShape: "${defaults.metalShape ?? "diamond"}",
    repetition: ${defaults.repetition ?? 2},
    shiftRed: ${defaults.shiftRed ?? 0.3},
    shiftBlue: ${defaults.shiftBlue ?? 0.3},
    contour: ${defaults.contour ?? 0.4},
    angle: ${defaults.angle ?? 70},
}

addPropertyControls(PaperShader, {
    shaderType: {
        type: ControlType.Enum,
        title: "Shader Type",
        options: ["meshGradient", "neuroNoise", "waves", "perlinNoise", "grainGradient", "voronoi", "dotGrid", "metaballs", "simplexNoise", "swirl", "liquidMetal"],
        optionTitles: ["Mesh Gradient", "Neuro Noise", "Waves", "Perlin Noise", "Grain Gradient", "Voronoi", "Dot Grid", "Metaballs", "Simplex Noise", "Swirl", "Liquid Metal"],
    },

    // === COMMON CONTROLS ===
    speed: {
        type: ControlType.Number,
        title: "Speed",
        min: 0,
        max: 3,
        step: 0.1,
        hidden: (props) => props.shaderType === "dotGrid",
    },
    scale: { type: ControlType.Number, title: "Scale", min: 0.01, max: 4, step: 0.01 },
    rotation: { type: ControlType.Number, title: "Rotation", min: 0, max: 360, step: 1 },
    offsetX: { type: ControlType.Number, title: "Offset X", min: -1, max: 1, step: 0.01 },
    offsetY: { type: ControlType.Number, title: "Offset Y", min: -1, max: 1, step: 0.01 },

    // === MULTI-COLOR SHADERS ===
    color1: {
        type: ControlType.Color,
        title: "Color 1",
        hidden: (props) => !["meshGradient", "grainGradient", "voronoi", "metaballs", "simplexNoise", "swirl"].includes(props.shaderType),
    },
    color2: {
        type: ControlType.Color,
        title: "Color 2",
        hidden: (props) => !["meshGradient", "grainGradient", "voronoi", "metaballs", "simplexNoise", "swirl"].includes(props.shaderType),
    },
    color3: {
        type: ControlType.Color,
        title: "Color 3",
        hidden: (props) => !["meshGradient", "grainGradient", "metaballs", "simplexNoise", "swirl"].includes(props.shaderType),
    },
    color4: {
        type: ControlType.Color,
        title: "Color 4",
        hidden: (props) => !["meshGradient", "grainGradient", "metaballs", "simplexNoise"].includes(props.shaderType),
    },
    color5: {
        type: ControlType.Color,
        title: "Color 5",
        hidden: (props) => !["metaballs", "simplexNoise"].includes(props.shaderType),
    },

    // === TWO-COLOR SHADERS ===
    colorBack: {
        type: ControlType.Color,
        title: "Background",
        hidden: (props) => !["neuroNoise", "waves", "perlinNoise", "grainGradient", "dotGrid", "metaballs", "swirl", "liquidMetal"].includes(props.shaderType),
    },
    colorFront: {
        type: ControlType.Color,
        title: "Foreground",
        hidden: (props) => !["neuroNoise", "waves", "perlinNoise"].includes(props.shaderType),
    },
    colorMid: {
        type: ControlType.Color,
        title: "Mid Color",
        hidden: (props) => props.shaderType !== "neuroNoise",
    },
    colorTint: {
        type: ControlType.Color,
        title: "Tint",
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    colorGlow: {
        type: ControlType.Color,
        title: "Glow Color",
        hidden: (props) => props.shaderType !== "voronoi",
    },
    colorGap: {
        type: ControlType.Color,
        title: "Gap Color",
        hidden: (props) => props.shaderType !== "voronoi",
    },
    colorFill: {
        type: ControlType.Color,
        title: "Fill",
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    colorStroke: {
        type: ControlType.Color,
        title: "Stroke",
        hidden: (props) => props.shaderType !== "dotGrid",
    },

    // === MESH GRADIENT ===
    distortion: {
        type: ControlType.Number,
        title: "Distortion",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => !["meshGradient", "liquidMetal"].includes(props.shaderType),
    },
    swirl: {
        type: ControlType.Number,
        title: "Swirl",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "meshGradient",
    },

    // === NEURO NOISE ===
    brightness: {
        type: ControlType.Number,
        title: "Brightness",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "neuroNoise",
    },
    contrast: {
        type: ControlType.Number,
        title: "Contrast",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "neuroNoise",
    },

    // === WAVES ===
    amplitude: {
        type: ControlType.Number,
        title: "Amplitude",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    frequency: {
        type: ControlType.Number,
        title: "Frequency",
        min: 0,
        max: 2,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    spacing: {
        type: ControlType.Number,
        title: "Spacing",
        min: 0,
        max: 2,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    proportion: {
        type: ControlType.Number,
        title: "Proportion",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => !["waves", "perlinNoise", "swirl"].includes(props.shaderType),
    },
    softness: {
        type: ControlType.Number,
        title: "Softness",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => !["waves", "perlinNoise", "grainGradient", "simplexNoise", "swirl", "liquidMetal"].includes(props.shaderType),
    },
    shape: {
        type: ControlType.Number,
        title: "Shape",
        min: 0,
        max: 3,
        step: 0.1,
        hidden: (props) => props.shaderType !== "waves",
    },

    // === PERLIN NOISE ===
    octaveCount: {
        type: ControlType.Number,
        title: "Octaves",
        min: 1,
        max: 8,
        step: 1,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    persistence: {
        type: ControlType.Number,
        title: "Persistence",
        min: 0.3,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    lacunarity: {
        type: ControlType.Number,
        title: "Lacunarity",
        min: 1.5,
        max: 10,
        step: 0.1,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },

    // === GRAIN GRADIENT ===
    intensity: {
        type: ControlType.Number,
        title: "Intensity",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "grainGradient",
    },
    noise: {
        type: ControlType.Number,
        title: "Noise",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => !["grainGradient", "swirl"].includes(props.shaderType),
    },
    grainShape: {
        type: ControlType.Enum,
        title: "Shape",
        options: ["wave", "dots", "truchet", "corners", "ripple", "blob", "sphere"],
        hidden: (props) => props.shaderType !== "grainGradient",
    },

    // === VORONOI ===
    stepsPerColor: {
        type: ControlType.Number,
        title: "Steps/Color",
        min: 1,
        max: 10,
        step: 1,
        hidden: (props) => !["voronoi", "simplexNoise"].includes(props.shaderType),
    },
    voronoiDistortion: {
        type: ControlType.Number,
        title: "Distortion",
        min: 0,
        max: 0.5,
        step: 0.01,
        hidden: (props) => props.shaderType !== "voronoi",
    },
    gap: {
        type: ControlType.Number,
        title: "Gap",
        min: 0,
        max: 0.1,
        step: 0.001,
        hidden: (props) => props.shaderType !== "voronoi",
    },
    glow: {
        type: ControlType.Number,
        title: "Glow",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "voronoi",
    },

    // === DOT GRID ===
    dotShape: {
        type: ControlType.Enum,
        title: "Shape",
        options: ["circle", "diamond", "square", "triangle"],
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    size: {
        type: ControlType.Number,
        title: "Size",
        min: 1,
        max: 100,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    gapX: {
        type: ControlType.Number,
        title: "Gap X",
        min: 2,
        max: 500,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    gapY: {
        type: ControlType.Number,
        title: "Gap Y",
        min: 2,
        max: 500,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    strokeWidth: {
        type: ControlType.Number,
        title: "Stroke Width",
        min: 0,
        max: 50,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    sizeRange: {
        type: ControlType.Number,
        title: "Size Variation",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    opacityRange: {
        type: ControlType.Number,
        title: "Opacity Variation",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "dotGrid",
    },

    // === METABALLS ===
    count: {
        type: ControlType.Number,
        title: "Count",
        min: 1,
        max: 20,
        step: 1,
        hidden: (props) => props.shaderType !== "metaballs",
    },
    metaballSize: {
        type: ControlType.Number,
        title: "Ball Size",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "metaballs",
    },

    // === SWIRL ===
    bandCount: {
        type: ControlType.Number,
        title: "Band Count",
        min: 0,
        max: 15,
        step: 1,
        hidden: (props) => props.shaderType !== "swirl",
    },
    twist: {
        type: ControlType.Number,
        title: "Twist",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },
    center: {
        type: ControlType.Number,
        title: "Center",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },
    noiseFrequency: {
        type: ControlType.Number,
        title: "Noise Freq",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },

    // === LIQUID METAL ===
    metalShape: {
        type: ControlType.Enum,
        title: "Shape",
        options: ["none", "circle", "diamond", "daisy", "metaballs"],
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    repetition: {
        type: ControlType.Number,
        title: "Repetition",
        min: 1,
        max: 10,
        step: 0.1,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    shiftRed: {
        type: ControlType.Number,
        title: "Shift Red",
        min: -1,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    shiftBlue: {
        type: ControlType.Number,
        title: "Shift Blue",
        min: -1,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    contour: {
        type: ControlType.Number,
        title: "Contour",
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    angle: {
        type: ControlType.Number,
        title: "Angle",
        min: 0,
        max: 360,
        step: 1,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
})`
}
