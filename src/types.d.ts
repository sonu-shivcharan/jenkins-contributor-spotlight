declare module '*.adoc' {
    const content: string;
    export const attributes: Record<string, any>;
    export default content;
}
