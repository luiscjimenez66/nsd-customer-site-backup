import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TokenStorageService } from '../services/token-storage.service';

@Injectable({
  providedIn: 'root'
})
export class InterceptorService implements HttpInterceptor {
  
  constructor(private _tokenStorageService: TokenStorageService) { }
  
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    let request = req;    
    if (this._tokenStorageService.isAuthenticated()) {
      request = this.addTokenHeader(req, <string>this._tokenStorageService.apiKey);
    }

    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        return this.errors(err);
      })
    );
  }

  private addTokenHeader(request: HttpRequest<any>, apiKeyNsd: string) {
    const headers = new HttpHeaders({
      'ApiKey': apiKeyNsd,
      'Type': '15'
    });

    return request.clone({ headers });
  }

  private errors(error: HttpErrorResponse) {
    return throwError(() => error);
  }
}