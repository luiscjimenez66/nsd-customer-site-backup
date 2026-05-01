import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class TokenStorageService {

    apiKey: string | null = null;

    isAuthenticated(): boolean {       
        if (this.apiKey == null || this.apiKey === "") {
            return false;
        } else {
            return true;
        }
    }
}