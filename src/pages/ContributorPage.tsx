import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// Using import.meta.glob to create a map of all .adoc files in the contributors directory
import type { AdocModule } from '../types/contributor';

// Using import.meta.glob to create a map of all .adoc files in the contributors directory
const adocModules = import.meta.glob<AdocModule>('./contributors/*.adoc');

function ContributorPage() {
    const { slug } = useParams<{ slug: string }>();
    const [module, setModule] = useState<AdocModule | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadContributor = async () => {
            setLoading(true);
            setError(null);

            // Construct the path (relative to this file)
            const path = `./contributors/${slug}.adoc`;
            const loader = adocModules[path];

            if (loader) {
                try {
                    const mod = await loader();

                    setModule(mod);
                } catch (err) {
                    console.error('Failed to load contributor:', err);
                    setError('Failed to load contributor profile.');
                }
            } else {
                setError('Contributor not found.');
            }
            setLoading(false);
        };

        if (slug) {
            loadContributor();
        }
    }, [slug]);

    if (loading) {
        return (
            <Container sx={{ py: 8, textAlign: 'center' }}>
                <Typography>Loading contributor profile...</Typography>
            </Container>
        );
    }

    if (error || !module) {
        return (
            <Container sx={{ py: 8 }}>
                <Link to='/' style={{ textDecoration: 'none' }}>
                    <Button startIcon={<ArrowBackIcon />}>Back to Home</Button>
                </Link>
                <Typography variant='h4' sx={{ mt: 4 }}>
                    {error || 'Not found'}
                </Typography>
            </Container>
        );
    }

    const { attributes, default: htmlContent } = module;
    const {
        'page-name': pageName,
        'page-location': pageLocation,
        'page-image': pageImage,
    } = attributes;
    return (
        <Container maxWidth='md' sx={{ py: 8 }}>
            <Link
                to='/'
                style={{
                    textDecoration: 'none',
                    marginBottom: '2rem',
                    display: 'inline-block',
                }}
            >
                <Button startIcon={<ArrowBackIcon />}>Back to Home</Button>
            </Link>

            <Box component='article' className='contributor-details'>
                <Box sx={{ mb: 4, textAlign: 'center' }}>
                    <img
                        src={'/' + pageImage || '/placeholder-avatar.png'}
                        alt={attributes['page-name']}
                        style={{
                            width: '200px',
                            height: '200px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                        }}
                    />
                    <Typography variant='h3' sx={{ mt: 2 }}>
                        {attributes['page-name']}
                    </Typography>
                    <Typography variant='h6' color='textSecondary'>
                        {attributes['page-location']}
                    </Typography>
                </Box>

                <Box
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                    sx={{
                        '& h2': { mt: 4, mb: 2 },
                        '& p': { mb: 2, lineHeight: 1.6 },
                    }}
                />
            </Box>
        </Container>
    );
}

export default ContributorPage;
