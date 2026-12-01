import React, { PropsWithChildren } from "react";
import { WidgetSelector } from '../components/modals/WidgetSelector';
import WidgetTabs from "@/components/widgets/WidgetTabs";

export default function Home({children}: PropsWithChildren): React.ReactNode {
    return (
        <WidgetTabs />
    )
}