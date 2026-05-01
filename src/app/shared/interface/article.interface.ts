import { RepositoryFile } from "./repository-file-interface";
import { User } from "./user.interface";

export interface Article {
    externalWebsiteArticleId: number;
    title: string;
    content: string;
    amountPictures: number;
    createdAt: Date;
    modifiedAt?: Date;
    deletedAt?: Date;

    userCreated: User;
    userModified?: User;
    userDeleted?: User;

    pictures: RepositoryFile[];
}