import { addPropertyControls, ControlType } from "framer"
import { MeshGradient } from "@paper-design/shaders-react"

interface Props {
    speed: number
    scale: number
    color1: string
    color2: string
    color3: string
    color4: string
}

export function MeshGradientShader(props: Props) {
    const { speed, scale, color1, color2, color3, color4 } = props
    return (
        <MeshGradient
            speed={speed}
            scale={scale}
            colors={[color1, color2, color3, color4]}
            style={{ width: "100%", height: "100%" }}
        />
    )
}

MeshGradientShader.defaultProps = {
    speed: 1,
    scale: 1,
    color1: "#FF6B6B",
    color2: "#4ECDC4",
    color3: "#45B7D1",
    color4: "#96CEB4",
}

addPropertyControls(MeshGradientShader, {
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
        min: 0.1,
        max: 4,
        step: 0.1,
    },
    color1: {
        type: ControlType.Color,
        title: "Color 1",
        defaultValue: "#FF6B6B",
    },
    color2: {
        type: ControlType.Color,
        title: "Color 2",
        defaultValue: "#4ECDC4",
    },
    color3: {
        type: ControlType.Color,
        title: "Color 3",
        defaultValue: "#45B7D1",
    },
    color4: {
        type: ControlType.Color,
        title: "Color 4",
        defaultValue: "#96CEB4",
    },
})

export default MeshGradientShader
