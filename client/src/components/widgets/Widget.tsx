import { ComponentPropsWithRef } from "react"
import { Box } from "@mui/material";
import React from "react";
import { WidgetPosition } from "./types";
import { WidgetProvider } from "@/components/widgets/WidgetProvider";

export type WidgetProps<T, R> = {
    locked?: boolean,
    position: WidgetPosition,
    width?: number,
    height?: number,
    value: T,
    evaluate: (value: T) => R,
} & ComponentPropsWithRef<typeof Box>;

export function Widget<T = any, R = any>({children, className, sx, locked = false, height = 1, width = 1, position, value, evaluate, ...rest}: WidgetProps<T, R>) {
    const [_locked, setLocked] = React.useState<boolean>(locked);
    const [_position, setPosition] = React.useState<WidgetPosition>(position);
    const _sx = {
        ...sx,
        width: "100%",
        height: "100%",
        gridColumn: `${position.x} / span ${width}`,
        gridRow: `${position.y} / span ${height}`,
    };
    return (
        <WidgetProvider<T> position={position} value={value} evaluate={evaluate}>
            <Box
                className={className}
                sx={_sx}
                {...rest}
                >
                {children}
            </Box>
        </WidgetProvider>
    )
}