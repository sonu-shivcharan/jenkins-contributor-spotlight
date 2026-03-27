import React, { useEffect, useState } from 'react';

import {
    Calendar,
    Github,
    Linkedin,
    CircleUser,
    GitCommitVertical,
} from 'lucide-react';
import XIcon from '../XIcon';
import { Card, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import './contributors.css';

import type { AdocModule } from '../../types/contributor';



interface ContributorCardProps {
    loader: () => Promise<AdocModule>;
    slug: string;
}

const ContributorCard = ({ loader, slug }: ContributorCardProps) => {

    const [module, setModule] = useState<AdocModule | null>(null);
    useEffect(() => {
        let isMounted = true;
        loader().then((mod) => {
            if (isMounted) setModule(mod);
        });
        return () => {
            isMounted = false;
        };
    }, [loader]);
    if (!module) {
        return (
            <Card
                sx={{
                    height: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Typography color='text.secondary'>Loading...</Typography>
            </Card>
        );
    }

    const { attributes } = module;
    const {
        'page-name': name,
        'page-linkedin': linkedin,
        'page-twitter': twitter,
        'page-github': github,
        'page-image': image,
        'page-pronouns': pronouns,
        'page-location': location,
        'page-firstcommit': firstcommit,
        'page-datepublished': datepublished,
    } = attributes;

    return (
        <Link to={`/contributors/${slug}`} className='contributor-link'>
            <div className='contributor-card'>
                <div className='contributor-image-wrapper'>
                    <img src={image} alt={name} loading='lazy' />
                </div>
                {firstcommit && (
                    <div className='contributor-est-badge'>
                        <GitCommitVertical
                            size={12}
                            fill='currentColor'
                            style={{ flexShrink: 0 }}
                        />
                        1st Commit in {firstcommit}
                    </div>
                )}

                <h3 className='contributor-name'>{name}</h3>

                <p className='contributor-location'>{location}</p>

                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '20px',
                    }}
                >
                    {datepublished && (
                        <div className='contributor-meta'>
                            <Calendar size={14} />
                            <span>{datepublished}</span>
                        </div>
                    )}
                    {pronouns && (
                        <div className='contributor-meta'>
                            <CircleUser size={14} />
                            <span>{pronouns}</span>
                        </div>
                    )}
                </div>

                <div className='contributor-links'>
                    {github || linkedin || twitter ? (
                        <>
                            {github && (
                                <a
                                    href={`https://github.com/${github}`}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    onClick={(e) => e.stopPropagation()}
                                    className='social-link'
                                    title={`${name}'s GitHub profile`}
                                >
                                    <Github size={18} />
                                </a>
                            )}

                            {linkedin && (
                                <a
                                    href={`https://linkedin.com/in/${linkedin}`}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    onClick={(e) => e.stopPropagation()}
                                    className='social-link'
                                    title={`${name}'s LinkedIn profile`}
                                >
                                    <Linkedin size={18} />
                                </a>
                            )}

                            {twitter && (
                                <a
                                    href={`https://x.com/${twitter}`}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    onClick={(e) => e.stopPropagation()}
                                    className='social-link'
                                    title={`${name}'s X (formerly Twitter) profile`}
                                >
                                    <XIcon size={18} />
                                </a>
                            )}
                        </>
                    ) : (
                        <span className='no-social-data'>No social links</span>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ContributorCard;
