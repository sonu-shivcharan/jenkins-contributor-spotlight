import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { GitCommitVertical, Github, Linkedin } from 'lucide-react';
import XIcon from '../Components/XIcon';
import '../Components/Contributor/contributors.css';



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
        'page-linkedin': pageLinkedin,
        'page-twitter': pageTwitter,
        'page-github': pageGithub,
        'page-pronouns': pagePronouns,
        'page-firstcommit': pageFirstCommit,
        'page-datepublished': pageDatePublished,
    } = attributes;

    const imageUrl = pageImage ? (pageImage.startsWith('/') ? pageImage : `/${pageImage}`) : '/placeholder-avatar.png';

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
                <Box sx={{ mb: 6, textAlign: 'center' }}>
                    <Box sx={{ position: 'relative', display: 'inline-block' }}>
                        <img
                            src={imageUrl}
                            alt={pageName}
                            style={{
                                width: '240px',
                                height: '240px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '4px solid #fff',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                            }}
                        />
                        {pageFirstCommit && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: 10,
                                    right: 10,
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    px: 2,
                                    py: 0.5,
                                    borderRadius: '20px',
                                    fontSize: '0.875rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                }}
                            >
                                <GitCommitVertical size={14} />
                                1st Commit: {pageFirstCommit}
                            </Box>
                        )}
                    </Box>

                    <Typography variant='h2' sx={{ mt: 3, fontWeight: 'bold' }}>
                        {pageName}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 1, color: 'text.secondary' }}>
                        {pageLocation && (
                            <Typography variant='h6'>
                                {pageLocation}
                            </Typography>
                        )}
                        {pagePronouns && (
                            <Typography variant='h6' sx={{ opacity: 0.8 }}>
                                • {pagePronouns}
                            </Typography>
                        )}
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3 }}>
                        {pageGithub && (
                            <a href={`https://github.com/${pageGithub}`} target='_blank' rel='noopener noreferrer' className='social-link-large'>
                                <Github size={24} />
                            </a>
                        )}
                        {pageLinkedin && (
                            <a href={`https://linkedin.com/in/${pageLinkedin}`} target='_blank' rel='noopener noreferrer' className='social-link-large'>
                                <Linkedin size={24} />
                            </a>
                        )}
                        {pageTwitter && (
                            <a href={`https://x.com/${pageTwitter}`} target='_blank' rel='noopener noreferrer' className='social-link-large'>
                                <XIcon size={24} />
                            </a>
                        )}
                    </Box>

                    {pageDatePublished && (
                        <Typography variant='body2' color='textSecondary' sx={{ mt: 2 }}>
                            Profile published on {pageDatePublished}
                        </Typography>
                    )}
                </Box>


                <Box
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                    sx={{
                        '& h2': { mt: 6, mb: 3, borderBottom: '1px solid #eee', pb: 1 },
                        '& p': { mb: 3, lineHeight: 1.8, fontSize: '1.1rem' },
                        '& ul, & ol': { mb: 3, pl: 4 },
                        '& li': { mb: 1, lineHeight: 1.8 },
                    }}
                />
            </Box>
        </Container>
    );

}

export default ContributorPage;
