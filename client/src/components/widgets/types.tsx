import { PropsWithChildren } from "react"
import { NewWidgetWidget } from "./displays/NewWidgetWidget"
import { BooleanWidget } from "./displays/BooleanWidget";
import { WidgetProps } from "./Widget";

export enum WidgetType {
    NewWidgetWidget,
    BooleanWidget,
}

export type WidgetPosition = {
    x: number,
    y: number
}

export type WidgetDefinition<T = any, R = any> = {
    type: WidgetType,
    position: WidgetPosition,
    locked: boolean
    height: number,
    width: number,
    value: T,
    evaluate: R,
};

export const WIDGETS = {
    [WidgetType.NewWidgetWidget]: () => NewWidgetWidget(),
    [WidgetType.BooleanWidget]: () => BooleanWidget(),
}