import { Paper } from '@mui/material';
import { Add } from '@mui/icons-material';

export function NewWidgetWidget() {
    return (
        <Paper className="h-24 items-center content-center text-center">
            <Add fontSize='large' className="text-slate-600"/>
        </Paper>
    );
}