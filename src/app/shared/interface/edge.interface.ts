import { RepositoryFile } from "./repository-file-interface";

export interface Edge {
    edgeId: number;
    edgeName: string;
    amountPictures: number;
    repositoryFiles?: RepositoryFile[];
}