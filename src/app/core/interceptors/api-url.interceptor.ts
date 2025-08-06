import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { API_URL } from "../configs/api-url.token";

export const appendApiUrl: HttpInterceptorFn = (req, next) => {
    const apiUrl = inject(API_URL);
    const isAbsoluteUrl = req.url.startsWith('http://') || req.url.startsWith('https://');
    const url = isAbsoluteUrl ? req.url : apiUrl + req.url;
    const clonedReq = req.clone({ url });
    
    return next(clonedReq);
}