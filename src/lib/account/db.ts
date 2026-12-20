import 'server-only'
import { createClient, type Client } from '@libsql/client'

const SCHEMA = [
  `create table if not exists "auth_user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailVerified" integer not null, "image" text, "createdAt" date not null, "updatedAt" date not null)`,
  `create table if not exists "auth_session" ("id" text not null primary key, "expiresAt" date not null, "token" text not null unique, "createdAt" date not null, "updatedAt" date not null, "ipAddress" text, "userAgent" text, "userId" text not null references "auth_user" ("id") on delete cascade)`,
  `create table if not exists "auth_account" ("id" text not null primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references "auth_user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" date, "refreshTokenExpiresAt" date, "scope" text, "password" text, "createdAt" date not null, "updatedAt" date not null)`,
  `create table if not exists "auth_verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresAt" date not null, "createdAt" date not null, "updatedAt" date not null)`,
  `create table if not exists "auth_rate_limit" ("id" text not null primary key, "key" text not null unique, "count" integer not null, "lastRequest" bigint not null)`,
  `create index if not exists "auth_session_userId_idx" on "auth_session" ("userId")`,
  `create index if not exists "auth_account_userId_idx" on "auth_account" ("userId")`,
  `create index if not exists "auth_verification_identifier_idx" on "auth_verification" ("identifier")`,
  `create table if not exists key (id text primary key, hash text not null unique, email text not null, name text not null, hint text not null, created_at integer not null, used_at integer)`,
  `create index if not exists key_email on key (email)`,
  `create table if not exists purchase (order_id text primary key, email text not null, plan text not null, refunded integer not null default 0, created_at integer not null)`,
  `create index if not exists purchase_email on purchase (email)`,
  `create table if not exists install (email text not null, item text not null, kind text not null, at integer not null, primary key (email, item))`,
  `create table if not exists free_install (item text not null, day text not null, n integer not null, primary key (item, day))`,
  `create table if not exists feedback (email text primary key, text text not null, share integer not null default 0, at integer not null)`,
  `create table if not exists attempt (bucket text not null, at integer not null)`,
  `create index if not exists attempt_bucket on attempt (bucket, at)`,
  `create table if not exists free_installer (item text not null, day text not null, who text not null, primary key (item, day, who))`,
  `create table if not exists free_fetch (item text not null, day text not null, via text not null, n integer not null, primary key (item, day, via))`,
  `create table if not exists install_salt (day text primary key, value text not null)`,
  `create table if not exists pulse (email text primary key, mood text not null, favourite text, at integer not null)`,
  `create table if not exists pulse_ask (email text primary key, at integer not null)`,
  `create table if not exists subscriber (email text primary key, source text, created_at integer not null, unsubscribed_at integer, country text)`,
  `create table if not exists broadcast_sent (slug text not null, email text not null, at integer not null, primary key (slug, email))`,
  `create table if not exists gift (code text primary key, email text not null unique, piece text not null, installs integer not null default 0, created_at integer not null)`,
  `create table if not exists onboarding (email text primary key, building text, source text, started_at integer not null, done_at integer, skipped integer not null default 0)`,
  `create table if not exists laptop_send (email text not null, page text, item text, opt_in integer not null default 0, first_source text, last_source text, created_at integer not null)`,
  `create table if not exists team (order_id text primary key, seats integer not null, created_at integer not null)`,
  `create table if not exists seat (owner text not null, email text not null, added_at integer not null, primary key (owner, email))`,
  `create index if not exists seat_email on seat (email)`,
  `create table if not exists onboarding_note (email text not null, step text not null, text text not null, primary key (email, step))`,
]

let ready: Promise<Client> | undefined

export function db() {
  ready ??= (async () => {
    const client = createClient({ url: process.env.DETENT_DB_URL ?? 'file:.detent/account.db', authToken: process.env.DETENT_DB_TOKEN })
    await client.batch(SCHEMA, 'write')
    return client
  })().catch((error) => {
    ready = undefined
    throw error
  })
  return ready
}
