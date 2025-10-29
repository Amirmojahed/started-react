import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import {ThemeProvider} from '@mui/material/styles';
import {muiTheme} from './assets/styles/muiTheme.ts';
import {pages} from './pages/pagesLoader';

export default function App() {
    return (
        <ThemeProvider theme={muiTheme}>
            <Router>
                <Routes>
                    {pages.map(({path, element: Page}) => (
                        <Route
                            key={path}
                            path={path}
                            element={<Page/>}
                        />
                    ))}
                </Routes>
            </Router>
        </ThemeProvider>
    );
}
