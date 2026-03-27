export interface ContributorAttributes {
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

export interface AdocModule {
    attributes: ContributorAttributes;
    default: string;
}
