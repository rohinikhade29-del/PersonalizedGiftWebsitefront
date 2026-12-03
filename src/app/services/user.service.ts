import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

const SERVER_URL = 'https://personalized-gift-website-1.onrender.com/api';


@Injectable({
    providedIn: 'root'
})
export class UserService {

    constructor(private http: HttpClient) { }

    register(user: User): Observable<any> {
        return this.http.post<any>(SERVER_URL + "/auth/register", user)
    }

    login(user: User): Observable<any> {
        return this.http.post<any>(SERVER_URL + "/auth/login", user)
    }
    allusers(): Observable<any> {
        return this.http.get(SERVER_URL + "/auth/users")
    }

    searchuser(email: any): Observable<any> {
        return this.http.get(SERVER_URL + "/auth/users" + email)
    }
}
