import { Paper } from '@mui/material';
import { WidgetContext } from '../WidgetProvider';
import React from 'react';

export function BooleanWidget() {
    const {value, evaluate} = React.useContext(WidgetContext);

    const [isTriggered, setIsTriggered] = React.useState<boolean>(evaluate(value));

    React.useEffect(() => {
        setIsTriggered(evaluate(value))
    }, [value]);

    console.log(value, isTriggered)

    return (
        <Paper className="h-24 items-center content-center text-center">
            {isTriggered ? "ON" : "OFF"}
        </Paper>
    );
}