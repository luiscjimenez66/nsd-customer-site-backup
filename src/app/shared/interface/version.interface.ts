import { Status } from "./status.interface";

export interface AppVersion {
    appVersionId: string;
    appVersionTitle: string;
    appVersionDescription: string;
    version: string;
    build: string;
    isObligatory: string;
    urlPlayStone: string;
    urlAppleStore: string;
    status: Status;
}