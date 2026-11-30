import React, { PropsWithChildren } from "react"
import { WidgetDefinition, WidgetType } from "@/components/widgets/types";
import { Widget } from "./Widget";
import { BooleanWidget } from "./displays/BooleanWidget";
import { NewWidgetWidget } from "./displays/NewWidgetWidget";

type WidgetTabContextValue = {
    tabs: WidgetTab[],
    setTabs: (tabs: WidgetTab[]) => void,
    selectedTab: number,
    setSelectedTab: (selectedTabIndex: number) => void,
    saveTabs: () => boolean,
    loadTabs: () => boolean,
}

type WidgetTabContextProps = {
    tabs: WidgetTab[],
    selectedTab: number,
}

type WidgetTab = {
    widgets: WidgetDefinition[]
}

const widgetContextDefaultValue = {
    tabs: [],
    setTabs: (_tabs: WidgetTab[]) => {},
    selectedTab: 0,
    setSelectedTab: (_index: number) => {},
    saveTabs: () => {return false},
    loadTabs: () => {return true}
} 
export const WidgetTabsContext = React.createContext<WidgetTabContextValue>(widgetContextDefaultValue);

export function WidgetTabsProvider({tabs, selectedTab = 0}: WidgetTabContextProps & PropsWithChildren) {
    const [_tabs, setTabs] = React.useState<WidgetTab[]>(tabs);
    const [_selectedTab, setSelectedTab] = React.useState<number>(selectedTab)
    const Provider = WidgetTabsContext.Provider;

    const SAVE_TABS = () => {
        //TODO
        return true;
    }

    const LOAD_TABS = () => {
        //TODO
        return true;
    }

    React.useEffect(() => {
        LOAD_TABS() 
        return (() => {
            SAVE_TABS()
        })
    }, []);

    console.log(_tabs);

    return (
        <Provider
            value={{
                tabs: _tabs,
                setTabs,
                selectedTab: _selectedTab,
                setSelectedTab,
                saveTabs: SAVE_TABS,
                loadTabs: LOAD_TABS
            }}
        >
            {_tabs.length > selectedTab && <Gridget tab={_tabs[selectedTab]}/>}
        </Provider>
    )
}

function Gridget({tab}: {tab: WidgetTab}) {
    return (
        <div className="p-2 gap-4 bg-slate-200 flex grid grid-cols-8 grid-rows-4">
            {tab.widgets.map((widget) => {
                let widgetNode = undefined;
                switch (widget.type) {
                    case WidgetType.NewWidgetWidget: {
                        widgetNode = <NewWidgetWidget />
                        break;
                    }
                    case WidgetType.BooleanWidget: {
                        widgetNode = <BooleanWidget />
                        break;
                    }
                }
                return widgetNode && (
                        <Widget key={"widget-" + JSON.stringify(widget.position)} {...widget}>
                            {widgetNode}
                        </Widget>
                    )
                })
            }
        </div>
    )
}

export default function WidgetTabs() {
    return (
        <WidgetTabsProvider tabs={[{
            widgets: [{
                type: WidgetType.NewWidgetWidget,
                locked: true,
                height: 1,
                width: 1,
                value: undefined,
                evaluate: undefined,
                position: {x: 1, y: 1}
            },{
                type: WidgetType.BooleanWidget,
                locked: true,
                height: 1,
                width: 1,
                value: 10,
                evaluate: (value: number) => { return value < 11 },
                position: {x: 2, y: 1}
            }]
        }]} selectedTab={0} />
    )
}