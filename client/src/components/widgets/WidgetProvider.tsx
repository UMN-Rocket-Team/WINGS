import React, { PropsWithChildren } from "react"
import { WidgetPosition } from "@/components/widgets/types";

type WidgetContextValue<T = any, R = any> = {
    position: WidgetPosition
    setPosition: (position: WidgetPosition) => void,
    value: T,
    evaluate: (value: T) => R,
}

type WidgetContextProps<T = any> = {
    position: WidgetPosition
    value: T,
    evaluate: (value: T) => void,
}

const widgetContextDefaultValue = {
    position: {x: NaN, y: NaN},
    setPosition: () => {},
    value: undefined,
    evaluate: () => {},
}

export const WidgetContext = React.createContext<WidgetContextValue>(widgetContextDefaultValue);

export function WidgetProvider<T = any>({children, position, value, evaluate}: WidgetContextProps & PropsWithChildren) {
    const [_position, setPosition] = React.useState<WidgetPosition>(position);
    const [_value, setValue] = React.useState<T>(value);
    const Provider = WidgetContext.Provider;

    React.useEffect(() => {
        setValue(value);
    }, [value]);

    return (
        <Provider
            value={{
                position: _position,
                setPosition,
                value,
                evaluate
            }}
        >
            {children}
        </Provider>
    )
}