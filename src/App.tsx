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

interface ContributorAttributes {
    'page-name'?: string;
    'page-linkedin'?: string;
    'page-twitter'?: string;
    'page-github'?: string;
    'page-email'?: string;
    'page-image'?: string;
    'page-pronouns'?: string;
    'page-location'?: string;
    'page-firstcommit'?: string;
    'page-datepublished'?: string;
    'page-featured'?: string;
    'page-intro'?: string;
    [key: string]: string | undefined;
}

interface AdocModule {
    attributes: ContributorAttributes;
    default: string;
}

// Use Vite's glob import to automatically pick up all .adoc files in the directory
const adocModules = import.meta.glob<AdocModule>(
    './pages/contributors/*.adoc',
    {
        eager: true,
    }
);

// Convert the glob object into an array we can map over
const contributors = Object.entries(adocModules).map(([path, module]) => ({
    path,
    attributes: module.attributes,
}));

function App() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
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
                >
                    {contributors.map((contrib, index) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                            <Card
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: 3,
                                }}
                            >
                                {contrib.attributes['page-image'] && (
                                    <CardMedia
                                        component='img'
                                        height='200'
                                        image={
                                            contrib.attributes['page-image']
                                        } // You'll need to make sure the image paths load properly
                                        alt={contrib.attributes['page-name']}
                                        sx={{ objectFit: 'cover' }}
                                    />
                                )}
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography
                                        gutterBottom
                                        variant='h5'
                                        component='h2'
                                        fontWeight='bold'
                                    >
                                        {contrib.attributes['page-name'] ||
                                            'Unknown Contributor'}
                                    </Typography>

                                    {contrib.attributes['page-location'] && (
                                        <Typography
                                            variant='body2'
                                            color='text.secondary'
                                            gutterBottom
                                        >
                                            <strong>Location:</strong>{' '}
                                            {
                                                contrib.attributes[
                                                    'page-location'
                                                ]
                                            }
                                        </Typography>
                                    )}

                                    {contrib.attributes['page-firstcommit'] && (
                                        <Typography
                                            variant='body2'
                                            color='text.secondary'
                                            gutterBottom
                                        >
                                            <strong>First Commit:</strong>{' '}
                                            {
                                                contrib.attributes[
                                                    'page-firstcommit'
                                                ]
                                            }
                                        </Typography>
                                    )}

                                    {contrib.attributes['page-pronouns'] && (
                                        <Typography
                                            variant='body2'
                                            color='text.secondary'
                                            gutterBottom
                                        >
                                            <strong>Pronouns:</strong>{' '}
                                            {
                                                contrib.attributes[
                                                    'page-pronouns'
                                                ]
                                            }
                                        </Typography>
                                    )}

                                    {contrib.attributes['page-intro'] && (
                                        <Typography
                                            variant='body2'
                                            sx={{ mt: 2 }}
                                            color='text.secondary'
                                        >
                                            {contrib.attributes['page-intro']}
                                        </Typography>
                                    )}
                                </CardContent>

                                {/* 
                                   You can selectively show the main HTML content below or on a separate page:
                                   <div style={{ padding: '0 16px 16px' }} dangerouslySetInnerHTML={{ __html: (adocModules[contrib.path] as any).default }} /> 
                                */}
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </>
    );
}

export default App;
