import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

@Injectable()
export class AuthService {
constructor(private readonly config: ConfigService) {
    if (getApps().length === 0) {
    initializeApp({
        projectId: this.config.getOrThrow<string>(
        'FIREBASE_PROJECT_ID',
        ),
    });
    }
}

async verificarToken(token: string) {
    return getAuth(getApp()).verifyIdToken(token);
}
}