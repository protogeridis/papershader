import { addPropertyControls, ControlType } from "framer"

// @ts-ignore - CDN import works at runtime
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

// Shader type options
const SHADER_TYPES = {
    meshGradient: "Mesh Gradient",
    neuroNoise: "Neuro Noise",
    waves: "Waves",
    perlinNoise: "Perlin Noise",
    grainGradient: "Grain Gradient",
    voronoi: "Voronoi",
    dotGrid: "Dot Grid",
    metaballs: "Metaballs",
    simplexNoise: "Simplex Noise",
    swirl: "Swirl",
    liquidMetal: "Liquid Metal",
} as const

type ShaderType = keyof typeof SHADER_TYPES
type DotGridShape = "circle" | "diamond" | "square" | "triangle"

interface ShaderProps {
    // Core
    shaderType: ShaderType

    // Common props
    speed: number
    scale: number
    rotation: number

    // Mesh Gradient specific
    meshColors: string[]
    distortion: number
    meshSwirl: number

    // Neuro Noise specific
    neuroColorFront: string
    neuroColorBack: string
    brightness: number

    // Waves specific
    wavesColor1: string
    wavesColor2: string
    amplitude: number
    frequency: number
    spacing: number
    wavesShape: number
    dutyCycle: number
    wavesSoftness: number

    // Perlin Noise specific
    perlinColor1: string
    perlinColor2: string
    perlinProportion: number
    perlinSoftness: number
    octaveCount: number
    persistence: number
    lacunarity: number

    // Grain Gradient specific
    grainColors: string[]
    grainSoftness: number
    grainIntensity: number
    grainNoise: number
    grainShape: number

    // Voronoi specific
    voronoiColors: string[]
    voronoiColorBack: string
    voronoiColorGlow: string
    stepsPerColor: number
    voronoiDistortion: number
    voronoiGap: number
    innerGlow: number

    // Dot Grid specific
    dotColorBack: string
    dotColorFill: string
    dotColorStroke: string
    dotShape: DotGridShape
    dotSize: number
    gridSpacingX: number
    gridSpacingY: number
    dotStrokeWidth: number
    dotSizeRange: number
    dotOpacityRange: number

    // Metaballs specific
    metaballsColors: string[]
    metaballsCount: number
    metaballsSize: number

    // Simplex Noise specific
    simplexColors: string[]
    simplexStepsPerColor: number
    simplexSoftness: number

    // Swirl specific
    swirlColors: string[]
    bandCount: number
    twist: number
    swirlSoftness: number
    noiseFreq: number
    noisePower: number

    // Liquid Metal specific
    liquidColorBack: string
    liquidColorTint: string
    liquidShape: string
    liquidRepetition: number
    liquidSoftness: number
    liquidShiftRed: number
    liquidShiftBlue: number
    liquidDistortion: number
    liquidContour: number
    liquidAngle: number
}

export function Shader(props: ShaderProps) {
    const { shaderType, speed, scale, rotation } = props

    const commonProps = {
        speed,
        scale,
        rotation,
        style: {
            width: "100%",
            height: "100%",
            minWidth: 200,
            minHeight: 200,
        },
    }

    switch (shaderType) {
        case "meshGradient":
            return (
                <MeshGradient
                    {...commonProps}
                    colors={props.meshColors}
                    distortion={props.distortion}
                    swirl={props.meshSwirl}
                />
            )

        case "neuroNoise":
            return (
                <NeuroNoise
                    {...commonProps}
                    colorFront={props.neuroColorFront}
                    colorBack={props.neuroColorBack}
                    brightness={props.brightness}
                />
            )

        case "waves":
            return (
                <Waves
                    {...commonProps}
                    color1={props.wavesColor1}
                    color2={props.wavesColor2}
                    amplitude={props.amplitude}
                    frequency={props.frequency}
                    spacing={props.spacing}
                    shape={props.wavesShape}
                    dutyCycle={props.dutyCycle}
                    softness={props.wavesSoftness}
                />
            )

        case "perlinNoise":
            return (
                <PerlinNoise
                    {...commonProps}
                    color1={props.perlinColor1}
                    color2={props.perlinColor2}
                    proportion={props.perlinProportion}
                    softness={props.perlinSoftness}
                    octaveCount={props.octaveCount}
                    persistence={props.persistence}
                    lacunarity={props.lacunarity}
                />
            )

        case "grainGradient":
            return (
                <GrainGradient
                    {...commonProps}
                    colors={props.grainColors}
                    softness={props.grainSoftness}
                    intensity={props.grainIntensity}
                    noise={props.grainNoise}
                    shape={props.grainShape}
                />
            )

        case "voronoi":
            return (
                <Voronoi
                    {...commonProps}
                    colors={props.voronoiColors}
                    colorBack={props.voronoiColorBack}
                    colorGlow={props.voronoiColorGlow}
                    stepsPerColor={props.stepsPerColor}
                    distortion={props.voronoiDistortion}
                    gap={props.voronoiGap}
                    innerGlow={props.innerGlow}
                />
            )

        case "dotGrid":
            return (
                <DotGrid
                    {...commonProps}
                    colorBack={props.dotColorBack}
                    colorFill={props.dotColorFill}
                    colorStroke={props.dotColorStroke}
                    shape={props.dotShape}
                    dotSize={props.dotSize}
                    gridSpacingX={props.gridSpacingX}
                    gridSpacingY={props.gridSpacingY}
                    strokeWidth={props.dotStrokeWidth}
                    sizeRange={props.dotSizeRange}
                    opacityRange={props.dotOpacityRange}
                />
            )

        case "metaballs":
            return (
                <Metaballs
                    {...commonProps}
                    colors={props.metaballsColors}
                    count={props.metaballsCount}
                    size={props.metaballsSize}
                />
            )

        case "simplexNoise":
            return (
                <SimplexNoise
                    {...commonProps}
                    colors={props.simplexColors}
                    stepsPerColor={props.simplexStepsPerColor}
                    softness={props.simplexSoftness}
                />
            )

        case "swirl":
            return (
                <Swirl
                    {...commonProps}
                    colors={props.swirlColors}
                    bandCount={props.bandCount}
                    twist={props.twist}
                    softness={props.swirlSoftness}
                    noiseFreq={props.noiseFreq}
                    noisePower={props.noisePower}
                />
            )

        case "liquidMetal":
            return (
                <LiquidMetal
                    {...commonProps}
                    colorBack={props.liquidColorBack}
                    colorTint={props.liquidColorTint}
                    shape={props.liquidShape as any}
                    repetition={props.liquidRepetition}
                    softness={props.liquidSoftness}
                    shiftRed={props.liquidShiftRed}
                    shiftBlue={props.liquidShiftBlue}
                    distortion={props.liquidDistortion}
                    contour={props.liquidContour}
                    angle={props.liquidAngle}
                />
            )

        default:
            return null
    }
}

// Default size for Framer canvas
Shader.displayName = "Shader"

// @ts-ignore
Shader.defaultProps = {
    width: 500,
    height: 500,
    shaderType: "meshGradient",
    speed: 1,
    scale: 1,
    rotation: 0,

    // Mesh Gradient
    meshColors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
    distortion: 0.5,
    meshSwirl: 0.5,

    // Neuro Noise
    neuroColorFront: "#FFFFFF",
    neuroColorBack: "#000000",
    brightness: 0.5,

    // Waves
    wavesColor1: "#1a1a2e",
    wavesColor2: "#4a90e2",
    amplitude: 0.5,
    frequency: 1,
    spacing: 1,
    wavesShape: 1,
    dutyCycle: 0.5,
    wavesSoftness: 0.5,

    // Perlin Noise
    perlinColor1: "#000000",
    perlinColor2: "#FFFFFF",
    perlinProportion: 0.5,
    perlinSoftness: 0.5,
    octaveCount: 4,
    persistence: 0.5,
    lacunarity: 2,

    // Grain Gradient
    grainColors: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
    grainSoftness: 0.5,
    grainIntensity: 0.5,
    grainNoise: 0.5,
    grainShape: 0,

    // Voronoi
    voronoiColors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
    voronoiColorBack: "#000000",
    voronoiColorGlow: "#FFFFFF",
    stepsPerColor: 2,
    voronoiDistortion: 0.1,
    voronoiGap: 0.02,
    innerGlow: 0.5,

    // Dot Grid
    dotColorBack: "#1a1a2e",
    dotColorFill: "#4a90e2",
    dotColorStroke: "#FFFFFF",
    dotShape: "circle",
    dotSize: 20,
    gridSpacingX: 50,
    gridSpacingY: 50,
    dotStrokeWidth: 0,
    dotSizeRange: 0,
    dotOpacityRange: 0,

    // Metaballs
    metaballsColors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
    metaballsCount: 10,
    metaballsSize: 0.5,

    // Simplex Noise
    simplexColors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
    simplexStepsPerColor: 3,
    simplexSoftness: 0.5,

    // Swirl
    swirlColors: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
    bandCount: 5,
    twist: 0.5,
    swirlSoftness: 0.5,
    noiseFreq: 0.5,
    noisePower: 0.3,

    // Liquid Metal
    liquidColorBack: "#aaaaac",
    liquidColorTint: "#ffffff",
    liquidShape: "diamond",
    liquidRepetition: 2,
    liquidSoftness: 0.1,
    liquidShiftRed: 0.3,
    liquidShiftBlue: 0.3,
    liquidDistortion: 0.07,
    liquidContour: 0.4,
    liquidAngle: 70,
}

// Property Controls
addPropertyControls(Shader, {
    // === SHADER TYPE SELECTOR ===
    shaderType: {
        type: ControlType.Enum,
        title: "Shader Type",
        options: Object.keys(SHADER_TYPES),
        optionTitles: Object.values(SHADER_TYPES),
        defaultValue: "meshGradient",
    },

    // === COMMON CONTROLS ===
    speed: {
        type: ControlType.Number,
        title: "Speed",
        defaultValue: 1,
        min: 0,
        max: 3,
        step: 0.1,
    },
    scale: {
        type: ControlType.Number,
        title: "Scale",
        defaultValue: 1,
        min: 0.01,
        max: 4,
        step: 0.01,
    },
    rotation: {
        type: ControlType.Number,
        title: "Rotation",
        defaultValue: 0,
        min: 0,
        max: 360,
        step: 1,
        unit: "deg",
    },

    // === MESH GRADIENT CONTROLS ===
    meshColors: {
        type: ControlType.Array,
        title: "Colors",
        control: { type: ControlType.Color },
        defaultValue: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
        hidden: (props) => props.shaderType !== "meshGradient",
    },
    distortion: {
        type: ControlType.Number,
        title: "Distortion",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "meshGradient",
    },
    meshSwirl: {
        type: ControlType.Number,
        title: "Swirl",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "meshGradient",
    },

    // === NEURO NOISE CONTROLS ===
    neuroColorFront: {
        type: ControlType.Color,
        title: "Front Color",
        defaultValue: "#FFFFFF",
        hidden: (props) => props.shaderType !== "neuroNoise",
    },
    neuroColorBack: {
        type: ControlType.Color,
        title: "Back Color",
        defaultValue: "#000000",
        hidden: (props) => props.shaderType !== "neuroNoise",
    },
    brightness: {
        type: ControlType.Number,
        title: "Brightness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "neuroNoise",
    },

    // === WAVES CONTROLS ===
    wavesColor1: {
        type: ControlType.Color,
        title: "Color 1",
        defaultValue: "#1a1a2e",
        hidden: (props) => props.shaderType !== "waves",
    },
    wavesColor2: {
        type: ControlType.Color,
        title: "Color 2",
        defaultValue: "#4a90e2",
        hidden: (props) => props.shaderType !== "waves",
    },
    amplitude: {
        type: ControlType.Number,
        title: "Amplitude",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    frequency: {
        type: ControlType.Number,
        title: "Frequency",
        defaultValue: 1,
        min: 0,
        max: 2,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    spacing: {
        type: ControlType.Number,
        title: "Spacing",
        defaultValue: 1,
        min: 0,
        max: 2,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    wavesShape: {
        type: ControlType.Number,
        title: "Shape",
        defaultValue: 1,
        min: 0,
        max: 3,
        step: 0.1,
        hidden: (props) => props.shaderType !== "waves",
    },
    dutyCycle: {
        type: ControlType.Number,
        title: "Duty Cycle",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },
    wavesSoftness: {
        type: ControlType.Number,
        title: "Softness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "waves",
    },

    // === PERLIN NOISE CONTROLS ===
    perlinColor1: {
        type: ControlType.Color,
        title: "Color 1",
        defaultValue: "#000000",
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    perlinColor2: {
        type: ControlType.Color,
        title: "Color 2",
        defaultValue: "#FFFFFF",
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    perlinProportion: {
        type: ControlType.Number,
        title: "Proportion",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    perlinSoftness: {
        type: ControlType.Number,
        title: "Softness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    octaveCount: {
        type: ControlType.Number,
        title: "Octaves",
        defaultValue: 4,
        min: 1,
        max: 8,
        step: 1,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    persistence: {
        type: ControlType.Number,
        title: "Persistence",
        defaultValue: 0.5,
        min: 0.3,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },
    lacunarity: {
        type: ControlType.Number,
        title: "Lacunarity",
        defaultValue: 2,
        min: 1.5,
        max: 10,
        step: 0.1,
        hidden: (props) => props.shaderType !== "perlinNoise",
    },

    // === GRAIN GRADIENT CONTROLS ===
    grainColors: {
        type: ControlType.Array,
        title: "Colors",
        control: { type: ControlType.Color },
        defaultValue: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
        hidden: (props) => props.shaderType !== "grainGradient",
    },
    grainSoftness: {
        type: ControlType.Number,
        title: "Softness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "grainGradient",
    },
    grainIntensity: {
        type: ControlType.Number,
        title: "Intensity",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "grainGradient",
    },
    grainNoise: {
        type: ControlType.Number,
        title: "Noise",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "grainGradient",
    },
    grainShape: {
        type: ControlType.Number,
        title: "Shape",
        defaultValue: 0,
        min: 0,
        max: 6,
        step: 1,
        hidden: (props) => props.shaderType !== "grainGradient",
    },

    // === VORONOI CONTROLS ===
    voronoiColors: {
        type: ControlType.Array,
        title: "Colors",
        control: { type: ControlType.Color },
        defaultValue: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
        hidden: (props) => props.shaderType !== "voronoi",
    },
    voronoiColorBack: {
        type: ControlType.Color,
        title: "Back Color",
        defaultValue: "#000000",
        hidden: (props) => props.shaderType !== "voronoi",
    },
    voronoiColorGlow: {
        type: ControlType.Color,
        title: "Glow Color",
        defaultValue: "#FFFFFF",
        hidden: (props) => props.shaderType !== "voronoi",
    },
    stepsPerColor: {
        type: ControlType.Number,
        title: "Steps Per Color",
        defaultValue: 2,
        min: 1,
        max: 3,
        step: 1,
        hidden: (props) => props.shaderType !== "voronoi",
    },
    voronoiDistortion: {
        type: ControlType.Number,
        title: "Distortion",
        defaultValue: 0.1,
        min: 0,
        max: 0.5,
        step: 0.01,
        hidden: (props) => props.shaderType !== "voronoi",
    },
    voronoiGap: {
        type: ControlType.Number,
        title: "Gap",
        defaultValue: 0.02,
        min: 0,
        max: 0.1,
        step: 0.005,
        hidden: (props) => props.shaderType !== "voronoi",
    },
    innerGlow: {
        type: ControlType.Number,
        title: "Inner Glow",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "voronoi",
    },

    // === DOT GRID CONTROLS ===
    dotColorBack: {
        type: ControlType.Color,
        title: "Back Color",
        defaultValue: "#1a1a2e",
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotColorFill: {
        type: ControlType.Color,
        title: "Fill Color",
        defaultValue: "#4a90e2",
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotColorStroke: {
        type: ControlType.Color,
        title: "Stroke Color",
        defaultValue: "#FFFFFF",
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotShape: {
        type: ControlType.Enum,
        title: "Shape",
        options: ["circle", "diamond", "square", "triangle"],
        optionTitles: ["Circle", "Diamond", "Square", "Triangle"],
        defaultValue: "circle",
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotSize: {
        type: ControlType.Number,
        title: "Dot Size",
        defaultValue: 20,
        min: 1,
        max: 100,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    gridSpacingX: {
        type: ControlType.Number,
        title: "Grid Spacing X",
        defaultValue: 50,
        min: 2,
        max: 500,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    gridSpacingY: {
        type: ControlType.Number,
        title: "Grid Spacing Y",
        defaultValue: 50,
        min: 2,
        max: 500,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotStrokeWidth: {
        type: ControlType.Number,
        title: "Stroke Width",
        defaultValue: 0,
        min: 0,
        max: 50,
        step: 1,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotSizeRange: {
        type: ControlType.Number,
        title: "Size Variation",
        defaultValue: 0,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "dotGrid",
    },
    dotOpacityRange: {
        type: ControlType.Number,
        title: "Opacity Variation",
        defaultValue: 0,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "dotGrid",
    },

    // === METABALLS CONTROLS ===
    metaballsColors: {
        type: ControlType.Array,
        title: "Colors",
        control: { type: ControlType.Color },
        defaultValue: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
        hidden: (props) => props.shaderType !== "metaballs",
    },
    metaballsCount: {
        type: ControlType.Number,
        title: "Count",
        defaultValue: 10,
        min: 1,
        max: 20,
        step: 1,
        hidden: (props) => props.shaderType !== "metaballs",
    },
    metaballsSize: {
        type: ControlType.Number,
        title: "Size",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "metaballs",
    },

    // === SIMPLEX NOISE CONTROLS ===
    simplexColors: {
        type: ControlType.Array,
        title: "Colors",
        control: { type: ControlType.Color },
        defaultValue: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
        hidden: (props) => props.shaderType !== "simplexNoise",
    },
    simplexStepsPerColor: {
        type: ControlType.Number,
        title: "Steps Per Color",
        defaultValue: 3,
        min: 1,
        max: 10,
        step: 1,
        hidden: (props) => props.shaderType !== "simplexNoise",
    },
    simplexSoftness: {
        type: ControlType.Number,
        title: "Softness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "simplexNoise",
    },

    // === SWIRL CONTROLS ===
    swirlColors: {
        type: ControlType.Array,
        title: "Colors",
        control: { type: ControlType.Color },
        defaultValue: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
        hidden: (props) => props.shaderType !== "swirl",
    },
    bandCount: {
        type: ControlType.Number,
        title: "Band Count",
        defaultValue: 5,
        min: 0,
        max: 15,
        step: 1,
        hidden: (props) => props.shaderType !== "swirl",
    },
    twist: {
        type: ControlType.Number,
        title: "Twist",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },
    swirlSoftness: {
        type: ControlType.Number,
        title: "Softness",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },
    noiseFreq: {
        type: ControlType.Number,
        title: "Noise Frequency",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },
    noisePower: {
        type: ControlType.Number,
        title: "Noise Power",
        defaultValue: 0.3,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "swirl",
    },

    // === LIQUID METAL CONTROLS ===
    liquidColorBack: {
        type: ControlType.Color,
        title: "Back Color",
        defaultValue: "#aaaaac",
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidColorTint: {
        type: ControlType.Color,
        title: "Tint Color",
        defaultValue: "#ffffff",
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidShape: {
        type: ControlType.Enum,
        title: "Shape",
        options: ["none", "circle", "daisy", "metaballs", "diamond"],
        optionTitles: ["None", "Circle", "Daisy", "Metaballs", "Diamond"],
        defaultValue: "diamond",
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidRepetition: {
        type: ControlType.Number,
        title: "Repetition",
        defaultValue: 2,
        min: 1,
        max: 10,
        step: 0.1,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidSoftness: {
        type: ControlType.Number,
        title: "Softness",
        defaultValue: 0.1,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidShiftRed: {
        type: ControlType.Number,
        title: "Shift Red",
        defaultValue: 0.3,
        min: -1,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidShiftBlue: {
        type: ControlType.Number,
        title: "Shift Blue",
        defaultValue: 0.3,
        min: -1,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidDistortion: {
        type: ControlType.Number,
        title: "Distortion",
        defaultValue: 0.07,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidContour: {
        type: ControlType.Number,
        title: "Contour",
        defaultValue: 0.4,
        min: 0,
        max: 1,
        step: 0.01,
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
    liquidAngle: {
        type: ControlType.Number,
        title: "Angle",
        defaultValue: 70,
        min: 0,
        max: 360,
        step: 1,
        unit: "deg",
        hidden: (props) => props.shaderType !== "liquidMetal",
    },
})
