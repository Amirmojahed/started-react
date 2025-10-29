import {createTheme} from '@mui/material/styles';

export const muiTheme = createTheme({
    cssVariables: true,
    palette: {
        primary: {
            main: '#22c55e',
        },
        // primary: {main: '#fff'},
        // secondary: {main: 'var(--color-secondary)'},
        // success: {main: 'var(--color-success)'},
    },
});
