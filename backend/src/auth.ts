import { Body, Controller, CanActivate, ExecutionContext, Injectable, Post, Req, SetMetadata, UnauthorizedException, HttpException, HttpStatus } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import type { Request } from 'express';

const derive = promisify(scrypt);
const PUBLIC = 'inventory-public';
const Public = () => SetMetadata(PUBLIC, true);
const digest = (value: string) => createHash('sha256').update(value).digest('hex');

@Injectable()
export class AuthService {
  private readonly email = process.env.INVENTORY_AUTH_EMAIL?.trim().toLowerCase() ?? '';
  private readonly hash = process.env.INVENTORY_AUTH_HASH ?? '';
  private readonly sessions = new Map<string, number>();
  private readonly attempts = new Map<string, { count: number; until: number }>();

  constructor() {
    if (!this.email || !/^[a-f0-9]{64}:[a-f0-9]{128}$/i.test(this.hash)) {
      throw new Error('Configure INVENTORY_AUTH_EMAIL and INVENTORY_AUTH_HASH before starting the API.');
    }
  }

  async login(body: unknown, ip: string) {
    const now = Date.now();
    for (const [key, value] of this.attempts) if (value.until <= now) this.attempts.delete(key);
    for (const [key, expiry] of this.sessions) if (expiry <= now) this.sessions.delete(key);
    if (this.attempts.size >= 10000 && !this.attempts.has(ip)) throw new HttpException('Try later', HttpStatus.TOO_MANY_REQUESTS);
    const attempt = this.attempts.get(ip) ?? { count: 0, until: now + 60000 };
    if (attempt.count >= 5) throw new HttpException('Try later', HttpStatus.TOO_MANY_REQUESTS);
    attempt.count++;
    this.attempts.set(ip, attempt);
    const input = body as { email?: unknown; password?: unknown } | null;
    if (typeof input?.email !== 'string' || typeof input?.password !== 'string' || input.email.length > 254 || input.password.length > 1024) throw new UnauthorizedException('Invalid credentials');
    const [salt, expected] = this.hash.split(':');
    const actual = await derive(input.password, Buffer.from(salt, 'hex'), 64) as Buffer;
    if (!timingSafeEqual(actual, Buffer.from(expected, 'hex')) || input.email.trim().toLowerCase() !== this.email) throw new UnauthorizedException('Invalid credentials');
    if (this.sessions.size >= 1000) throw new HttpException('Try later', HttpStatus.TOO_MANY_REQUESTS);
    const token = randomBytes(32).toString('hex');
    this.sessions.set(digest(token), now + 30 * 60 * 1000);
    return { token, expiresIn: 1800 };
  }

  token(request: Request): string {
    const value = request.headers.authorization ?? '';
    return /^Bearer [a-f0-9]{64}$/.test(value) ? value.slice(7) : '';
  }

  valid(request: Request): boolean {
    const token = this.token(request);
    if (!token) return false;
    const key = digest(token);
    const expiry = this.sessions.get(key);
    if (!expiry || expiry <= Date.now()) { this.sessions.delete(key); return false; }
    return true;
  }

  logout(request: Request) { this.sessions.delete(digest(this.token(request))); }
}

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly auth: AuthService) {}
  canActivate(context: ExecutionContext): boolean {
    if (this.reflector.getAllAndOverride<boolean>(PUBLIC, [context.getHandler(), context.getClass()])) return true;
    if (!this.auth.valid(context.switchToHttp().getRequest<Request>())) throw new UnauthorizedException();
    return true;
  }
}

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Public()
  @Post('login')
  login(@Body() body: unknown, @Req() request: Request) { return this.auth.login(body, request.ip ?? request.socket.remoteAddress ?? 'unknown'); }
  @Post('logout')
  logout(@Req() request: Request) { this.auth.logout(request); return { success: true }; }
}
