export interface RepositoryFile {
    repositoryFileId: number;
    url: string;
    title: string;
    fileName: string;
    description: string;
}

export interface ExternalWebsitePicture {
    repositoryFile: RepositoryFile;
}