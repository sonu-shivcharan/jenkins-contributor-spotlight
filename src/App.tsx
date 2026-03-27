import { useState, useEffect, type ReactEventHandler } from 'react';
import {
    Box,
    Typography,
    useMediaQuery,
    useTheme,
    Grid,
    Card,
    CardContent,
    CardMedia,
} from '@mui/material';
import JenkinsLogo from './images/jenkins.png';
import ContributorCard from './Components/Contributor/ContributorCard';

import type { AdocModule } from './types/contributor';


// Use Vite's glob import to automatically pick up all .adoc files in the directory
// Reverted to lazy loading (on-demand)
const adocModules = import.meta.glob<AdocModule>('./pages/contributors/*.adoc');
const contributorPaths = Object.keys(adocModules);

function App() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [darkmode, setDarkmode] = useState<boolean | null>(null);
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const mediaquery =
                window.matchMedia &&
                window.matchMedia('(prefers-color-scheme: dark)');
            setDarkmode(mediaquery.matches);
            const handler = (event: MediaQueryListEvent) => {
                setDarkmode(event.matches);
            };
            mediaquery.addEventListener('change', handler);
            return () => {
                mediaquery.removeEventListener('change', handler);
            };
        }
    }, []);
    return (
        <>
            <Box
                display='flex'
                flexDirection='column'
                alignItems='center'
                justifyContent='flex-start'
                padding={isMobile ? 5 : 10}
                sx={{
                    backgroundImage:
                        'url("marek-szturc-2s3fI3M1lO0-unsplash.jpg")',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <Typography
                    variant={isMobile ? 'h5' : 'h4'}
                    textAlign='center'
                    style={{ color: 'black' }}
                >
                    <strong>Meet the driving forces behind Jenkins</strong>
                    <br />
                    as we showcase the top contributors shaping the future of
                    continuous integration and delivery
                </Typography>
                <Box sx={{ paddingTop: 8 }}>
                    <img src={JenkinsLogo} alt='Jenkins logo' />
                </Box>
            </Box>

            <div
                style={{
                    textAlign: 'center',
                    fontSize: '35px',
                    fontWeight: 'bolder',
                    background: 'transparent',
                    padding: '20px',
                }}
            >
                Contributor Spotlight
            </div>

            <Box sx={{ padding: '20px 5%' }}>
                <Grid
                    container
                    spacing={4}
                    justifyContent='center'
                    sx={{ maxWidth: '1200px', margin: '0 auto' }}
                    className={`contributors-container ${darkmode ? 'dark' : 'light'}`}
                >
                    {contributorPaths.map((path) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={path}>
                            <ContributorCard
                                loader={adocModules[path]}
                                slug={path
                                    .replace('./pages/contributors/', '')
                                    .replace('.adoc', '')}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </>
    );
}

export default App;
