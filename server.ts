import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

interface SubscriberRecord {
  email: string;
  sourcePage: string;
  subscribedAt: string;
}

interface ArticleRecord {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  tags: string[];
  coverImage?: string;
  coverCaption?: string;
  pdfPath?: string;
  pdfName?: string;
  pdfSizeBytes?: number;
  pdfUpdatedAt?: string;
  readTime: string;
  author: string;
  publishedAt: string;
  addedAt?: string;
  updatedAt?: string;
}

interface CaseStudyRecord {
  id: string;
  title: string;
  category: string;
  badge: string;
  summary: string;
  role: string;
  domain: string;
  team: string;
  governance: string;
  content: string;
  tags: string[];
  coverImage?: string;
  coverCaption?: string;
  pdfPath?: string;
  pdfName?: string;
  pdfSizeBytes?: number;
  pdfUpdatedAt?: string;
  readTime: string;
  author: string;
  publishedAt: string;
  dateLocked?: boolean;
  addedAt?: string;
  updatedAt?: string;
}

const LOCKED_CASE_STUDY_DATES: Readonly<Record<string, string>> = Object.freeze({
  'cs-brd-coal-mine-ems-v1': '2025-10-24T12:00:00.000Z',
  'cs-brd-dgms-5g-private-network-coal-mine-v1': '2025-10-22T12:00:00.000Z',
  'cs-prd-coal-mine-ems-v1': '2025-10-20T12:00:00.000Z',
  'cs-prd-dgms-5g-private-network-coal-mine-v1': '2025-10-18T12:00:00.000Z',
});

function getLockedCaseStudyDate(id: string, existing?: { dateLocked?: boolean; publishedAt?: string }): string | null {
  if (Object.prototype.hasOwnProperty.call(LOCKED_CASE_STUDY_DATES, id)) {
    return LOCKED_CASE_STUDY_DATES[id];
  }
  if (existing?.dateLocked && typeof existing.publishedAt === 'string' && existing.publishedAt.trim()) {
    return existing.publishedAt.trim();
  }
  return null;
}

function enforceLockedCaseStudyDate(
  record: CaseStudyRecord,
  existing?: { dateLocked?: boolean; publishedAt?: string }
): CaseStudyRecord {
  const lockedDate = getLockedCaseStudyDate(record.id, existing ?? record);
  if (!lockedDate) return record;
  const next: CaseStudyRecord = {
    ...record,
    publishedAt: lockedDate,
    dateLocked: true,
  };
  if (next.pdfUpdatedAt) {
    next.pdfUpdatedAt = lockedDate;
  }
  return next;
}

interface PodcastRecord {
  id: string;
  videoId: string;
  youtubeUrl: string;
  title: string;
  topic: string;
  description: string;
  duration: string;
  publishedAt: string;
}

interface AuthorAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface ResumeMetaRecord {
  originalName: string;
  storedName: 'resume-uploaded.pdf' | 'resume-uploaded.docx';
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
  storedPath?: string;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const PUBLIC_DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'newsletter-subscribers.json');
const ARTICLES_FILE = path.join(DATA_DIR, 'articles.json');
const PUBLIC_ARTICLES_FILE = path.join(PUBLIC_DATA_DIR, 'articles.json');
const CASE_STUDIES_FILE = path.join(DATA_DIR, 'case-studies.json');
const PUBLIC_CASE_STUDIES_FILE = path.join(PUBLIC_DATA_DIR, 'case-studies.json');
const PUBLIC_DOCS_DIR = path.resolve(process.cwd(), 'public', 'assets', 'documents');
const PODCASTS_FILE = path.join(DATA_DIR, 'podcasts.json');
const PUBLIC_PODCASTS_FILE = path.join(PUBLIC_DATA_DIR, 'podcasts.json');
const AUTHOR_AUTH_FILE = path.join(DATA_DIR, 'author-auth.json');
const RESUME_META_FILE = path.join(DATA_DIR, 'resume-meta.json');
const PUBLIC_RESUME_META_FILE = path.join(PUBLIC_DATA_DIR, 'resume-meta.json');
const MAX_RESUME_BYTES = 8 * 1024 * 1024;
const MAX_DOC_PDF_BYTES = 10 * 1024 * 1024;
const MAX_IMAGE_STR_LEN = 1_500_000;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{4,64}$/;
const SAFE_PDF_FILENAME_REGEX = /^[a-zA-Z0-9_-]{4,80}\.pdf$/;
const YOUTUBE_VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const SAFE_DATA_IMAGE_REGEX = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;
const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
]);

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_FAILURES = 10;

const activeSessions = new Map<string, number>();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

let subscriberWriteQueue: Promise<void> = Promise.resolve();
let articleWriteQueue: Promise<void> = Promise.resolve();
let caseStudyWriteQueue: Promise<void> = Promise.resolve();
let podcastWriteQueue: Promise<void> = Promise.resolve();
let authSetupQueue: Promise<void> = Promise.resolve();
let resumeWriteQueue: Promise<void> = Promise.resolve();

const SEED_ARTICLES: ArticleRecord[] = [
  {
    id: 'seed-agentic-ai-telecom-noc',
    title: 'From Heuristic Rules to Agentic AI in Autonomous Telecom NOCs',
    category: 'Agentic AI',
    summary:
      'Why static correlation rules struggle across disaggregated 5G cores and how multi-agent LLM workflows support grounded Root Cause Analysis under human-in-the-loop oversight.',
    coverImage: 'assets/images/telecom_5g_hero_1786021255925.jpg',
    coverCaption: 'Multi-agent NOC orchestration bridging 5G telemetry streams and assisted RCA workflows.',
    content:
      'Legacy Network Operations Centers rely heavily on brittle, static threshold rules and manual runbooks. As operators transition to cloud-native 5G Standalone cores and multi-vendor Open RAN topologies, alarm volume grows significantly while root causes span radio, transport, and Kubernetes infrastructure simultaneously.\n\n## Multi-Agent Telemetry & Reasoning Pipeline\n\nAn Agentic AI architecture pairs streaming telemetry ingestion (Kafka and Prometheus) with specialized reasoning agents: a Topology Correlation Agent, a 3GPP Specification Retrieval Agent backed by RAG, and a Policy-Checked Remediation Agent.\n\n[IMAGE_PLACEHOLDER: Multi-Agent Telecom NOC Reference Architecture | Replace with final sequence diagram illustrating Kafka telemetry ingestion -> RAG 3GPP Agent -> Policy-Checked Remediation]\n\n## Guardrails & Operational Governance\n\nInstead of flooding Tier-2 engineers with thousands of raw syslog events, the orchestrator synthesizes a grounded Root Cause Analysis brief referencing relevant 3GPP clauses and surfaces candidate actions via NETCONF/YANG under strict human-in-the-loop approval guardrails.',
    tags: ['Agentic AI', 'NOC Automation', 'RAG', '3GPP'],
    readTime: '6 min read',
    author: 'Pradeep Dhote',
    publishedAt: '2026-10-18T14:30:00.000Z',
  },
  {
    id: 'seed-private-5g-urllc-blueprint',
    title: 'Architecting Enterprise Private 5G Standalone with URLLC Network Slicing',
    category: 'Private 5G',
    summary:
      'A practical execution framework for CBRS spectrum planning, deterministic low-latency slicing, and Zero-Trust SIM security across automated industrial sites.',
    coverImage: 'assets/images/telecom_5g_hero_1786021255925.jpg',
    coverCaption: 'Industrial Private 5G SA deployment topology with local edge UPF breakout.',
    content:
      'Industrial automation demands deterministic wireless connectivity that Wi-Fi often struggles to sustain under high RF interference and rapid mobility. Private 5G Standalone (SA) addresses this through dedicated gNodeB scheduling, local User Plane Function (UPF) breakout, and end-to-end network slicing.\n\n[IMAGE: assets/images/telecom_5g_hero_1786021255925.jpg | Reference Topology: Enterprise Private 5G Standalone Edge UPF & RAN Slicing]\n\n## Three Core Architecture Pillars\n\nKey architectural pillars include: 1) RF propagation modeling for indoor metal-dense environments using CBRS Band 48; 2) Deploying edge UPF nodes on-premises to keep latency low for AGVs and robotic arms; and 3) Enforcing Zero-Trust device identity using eSIM / physical UICC authentication tied directly to enterprise IAM.\n\n[IMAGE_PLACEHOLDER: URLLC Slice Latency & Coverage Comparison | Reference placeholder for plant floor RF coverage & packet delay budget comparison]\n\nWhen governed under structured PMP-aligned and Agile delivery practices, multi-site enterprise rollouts gain clearer milestone visibility, stronger dependency tracking, and smoother IT/OT alignment.',
    tags: ['Private 5G', 'URLLC', 'CBRS', 'Edge UPF'],
    readTime: '5 min read',
    author: 'Pradeep Dhote',
    publishedAt: '2026-09-29T10:15:00.000Z',
  },
  {
    id: 'seed-oran-near-rt-ric-energy',
    title: 'Open RAN Near-RT RIC: Custom xApps for Dynamic Cell Energy Optimization',
    category: 'Open RAN',
    summary:
      'Designing E2-interface connected xApps that forecast regional traffic dips and safely orchestrate carrier sleep states without degrading KPI SLAs.',
    content:
      'Radio Access Networks represent a major share of a mobile operator\'s energy footprint. Within the O-RAN Alliance architecture, the Near-Real-Time RAN Intelligent Controller (Near-RT RIC) opens a standardized E2 control loop operating between 10ms and 1s.\n\n[IMAGE_PLACEHOLDER: O-RAN Near-RT RIC E2 Control Loop Diagram | Reference placeholder illustrating Non-RT RIC rApp policy -> Near-RT RIC Energy Saving xApp -> O-DU / O-RU sleep control]\n\n## Forecasting Load & Policy Guardrails\n\nBy training lightweight time-series forecasting models on PRB utilization and handover telemetry, a custom Energy Saving xApp can identify low-traffic corridors during off-peak hours and selectively place MIMO layers or secondary carriers into micro-sleep states.\n\nCrucially, policy guardrails ensure immediate wake-up triggers whenever active UE throughput or RACH load crosses safety thresholds, supporting targeted RAN power reduction while preserving call setup reliability.',
    tags: ['O-RAN', 'Near-RT RIC', 'xApps', 'Green 5G'],
    readTime: '5 min read',
    author: 'Pradeep Dhote',
    publishedAt: '2026-08-14T16:00:00.000Z',
  },
];

function getEnvAuthorPasscode(): string {
  return (process.env.AUTHOR_PASSCODE || '').trim();
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function hashPasscodeScrypt(passcode: string, salt: string): Buffer {
  return crypto.scryptSync(passcode, salt, 64);
}

async function readAuthorAuth(): Promise<AuthorAuthRecord | null> {
  try {
    const raw = await fs.readFile(AUTHOR_AUTH_FILE, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof (parsed as AuthorAuthRecord).salt === 'string' &&
      typeof (parsed as AuthorAuthRecord).hash === 'string'
    ) {
      return parsed as AuthorAuthRecord;
    }
    return null;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return null;
    }
    throw err;
  }
}

function issueSessionToken(): { token: string; expiresInSeconds: number } {
  const now = Date.now();
  for (const [existingToken, expiry] of activeSessions.entries()) {
    if (expiry <= now) {
      activeSessions.delete(existingToken);
    }
  }
  const token = crypto.randomBytes(32).toString('hex');
  activeSessions.set(token, now + SESSION_TTL_MS);
  return { token, expiresInSeconds: Math.floor(SESSION_TTL_MS / 1000) };
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  return token.length > 0 ? token : null;
}

function requireAuthorAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Author authentication is required for this action.' });
    return;
  }
  const expiry = activeSessions.get(token);
  if (!expiry || expiry <= Date.now()) {
    activeSessions.delete(token);
    res.status(401).json({ error: 'Author session expired. Please unlock Author Studio again.' });
    return;
  }
  next();
}

function getClientIpKey(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkLoginRateLimit(ipKey: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    return true;
  }
  return entry.count < MAX_LOGIN_FAILURES;
}

function recordLoginFailure(ipKey: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ipKey, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginFailures(ipKey: string): void {
  loginAttempts.delete(ipKey);
}

async function readJsonArrayFile<T>(filePath: string): Promise<T[] | null> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return null;
    }
    throw err;
  }
}

async function writeJsonAtomic(filePath: string, data: unknown): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempFile = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(tempFile, filePath);
}

function sanitizeArticleImageUrl(rawValue: unknown): string | undefined {
  if (typeof rawValue !== 'string') return undefined;
  const trimmed = rawValue.trim();
  if (!trimmed || trimmed.length > MAX_IMAGE_STR_LEN) return undefined;

  if (SAFE_DATA_IMAGE_REGEX.test(trimmed)) {
    return trimmed;
  }
  if (/^(assets\/(images|aistudio)\/|\/assets\/(images|aistudio)\/)[a-zA-Z0-9._/-]+$/.test(trimmed) && !trimmed.includes('..')) {
    return trimmed.replace(/^\//, '');
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

async function readSubscribers(): Promise<SubscriberRecord[]> {
  const records = await readJsonArrayFile<SubscriberRecord>(SUBSCRIBERS_FILE);
  if (!records) return [];
  return records.filter(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.email === 'string' &&
      typeof item.subscribedAt === 'string'
  );
}

async function persistSubscriber(
  email: string,
  sourcePage: string
): Promise<{ status: 'subscribed' | 'already_subscribed' }> {
  let resultStatus: 'subscribed' | 'already_subscribed' = 'subscribed';

  const task = subscriberWriteQueue.then(async () => {
    const existing = await readSubscribers();
    const alreadyExists = existing.some((record) => record.email.toLowerCase() === email);

    if (alreadyExists) {
      resultStatus = 'already_subscribed';
      return;
    }

    const updated: SubscriberRecord[] = [
      ...existing,
      {
        email,
        sourcePage,
        subscribedAt: new Date().toISOString(),
      },
    ];

    await writeJsonAtomic(SUBSCRIBERS_FILE, updated);
    resultStatus = 'subscribed';
  });

  subscriberWriteQueue = task.catch(() => undefined);
  await task;
  return { status: resultStatus };
}

async function syncPublicArticles(list: ArticleRecord[]): Promise<void> {
  await writeJsonAtomic(PUBLIC_ARTICLES_FILE, list).catch(() => undefined);
}

async function syncPublicPodcasts(list: PodcastRecord[]): Promise<void> {
  await writeJsonAtomic(PUBLIC_PODCASTS_FILE, list).catch(() => undefined);
}

async function getArticles(): Promise<ArticleRecord[]> {
  const fromPublic = await readJsonArrayFile<ArticleRecord>(PUBLIC_ARTICLES_FILE);
  if (fromPublic !== null) {
    return sortNewestEntryFirst(fromPublic);
  }
  const existing = await readJsonArrayFile<ArticleRecord>(ARTICLES_FILE);
  if (existing === null) {
    const task = articleWriteQueue.then(async () => {
      const checkAgain = await readJsonArrayFile<ArticleRecord>(ARTICLES_FILE);
      if (checkAgain === null) {
        await writeJsonAtomic(ARTICLES_FILE, SEED_ARTICLES);
        await syncPublicArticles(SEED_ARTICLES);
      }
    });
    articleWriteQueue = task.catch(() => undefined);
    await task;
    return sortNewestEntryFirst(SEED_ARTICLES);
  }
  return sortNewestEntryFirst(existing);
}
function getEntryOrderTimestamp(item: {
  addedAt?: string;
  createdAt?: string;
  publishedAt?: string;
}): number {
  const added = item.addedAt ? Date.parse(item.addedAt) : Number.NaN;
  if (!Number.isNaN(added)) return added;
  const created = item.createdAt ? Date.parse(item.createdAt) : Number.NaN;
  if (!Number.isNaN(created)) return created;
  const published = item.publishedAt ? Date.parse(item.publishedAt) : Number.NaN;
  return Number.isNaN(published) ? 0 : published;
}

function sortNewestEntryFirst<
  T extends { addedAt?: string; createdAt?: string; publishedAt?: string },
>(items: T[]): T[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const diff = getEntryOrderTimestamp(b.item) - getEntryOrderTimestamp(a.item);
      if (diff !== 0) return diff;
      const pubA = a.item.publishedAt ? Date.parse(a.item.publishedAt) : 0;
      const pubB = b.item.publishedAt ? Date.parse(b.item.publishedAt) : 0;
      const pubDiff = (Number.isNaN(pubB) ? 0 : pubB) - (Number.isNaN(pubA) ? 0 : pubA);
      if (pubDiff !== 0) return pubDiff;
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}
async function createArticle(input: {
  title: string;
  category: string;
  summary: string;
  content: string;
  tags: string[];
  coverImage?: string;
  coverCaption?: string;
}): Promise<ArticleRecord> {
  const wordCount = input.content
    .replace(/\[IMAGE(?:_PLACEHOLDER)?:[^\]]+\]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));

  const newArticle: ArticleRecord = {
    id: `art_${crypto.randomUUID()}`,
    title: input.title,
    category: input.category,
    summary: input.summary,
    content: input.content,
    tags: input.tags,
    ...(input.coverImage ? { coverImage: input.coverImage } : {}),
    ...(input.coverCaption ? { coverCaption: input.coverCaption } : {}),
    readTime: `${minutes} min read`,
    author: 'Pradeep Dhote',
    publishedAt: new Date().toISOString(),
    addedAt: new Date().toISOString(),
  };

  const task = articleWriteQueue.then(async () => {
    const current = await readArticlesUnlocked();
    const updated = [newArticle, ...current];
    await writeJsonAtomic(ARTICLES_FILE, updated);
    await syncPublicArticles(updated);
  });

  articleWriteQueue = task.catch(() => undefined);
  await task;
  return newArticle;
}

async function syncPublicCaseStudies(list: CaseStudyRecord[]): Promise<void> {
  await writeJsonAtomic(PUBLIC_CASE_STUDIES_FILE, list).catch(() => undefined);
}

function estimateReadTime(content: string): string {
  const wordCount = content
    .replace(/\[IMAGE(?:_PLACEHOLDER)?:[^\]]+\]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

function resolveSafeDocPdfPath(filename: string): string | null {
  if (!SAFE_PDF_FILENAME_REGEX.test(filename)) return null;
  const resolved = path.resolve(PUBLIC_DOCS_DIR, filename);
  if (!resolved.startsWith(`${PUBLIC_DOCS_DIR}${path.sep}`)) return null;
  return resolved;
}

function sanitizePdfDisplayName(rawHeader: unknown, fallbackStem: string): string {
  let decoded = '';
  if (typeof rawHeader === 'string' && rawHeader.trim().length > 0) {
    try {
      decoded = decodeURIComponent(rawHeader.trim());
    } catch {
      decoded = rawHeader.trim();
    }
  }
  const base = path.basename(decoded).replace(/[^a-zA-Z0-9._ -]/g, '_').trim();
  const stem = base.replace(/\.pdf$/i, '').replace(/^[._-]+|[._-]+$/g, '').slice(0, 90);
  const safeFallback = fallbackStem.replace(/[^a-zA-Z0-9._-]/g, '-').slice(0, 60) || 'document';
  return `${stem || safeFallback}.pdf`;
}

function isValidPdfBuffer(buf: unknown): buf is Buffer {
  return (
    Buffer.isBuffer(buf) &&
    buf.length >= 5 &&
    buf.length <= MAX_DOC_PDF_BYTES &&
    buf.subarray(0, 5).equals(Buffer.from('%PDF-'))
  );
}

async function saveDocumentPdfFile(
  prefix: 'cs' | 'art',
  id: string,
  fileBuffer: Buffer,
  rawName: string
): Promise<{ pdfPath: string; pdfName: string; pdfSizeBytes: number; pdfUpdatedAt: string }> {
  const storedName = `${prefix}-${id}.pdf`;
  const targetPath = resolveSafeDocPdfPath(storedName);
  if (!targetPath) {
    throw new Error('Invalid target PDF path.');
  }
  await fs.mkdir(PUBLIC_DOCS_DIR, { recursive: true });
  const tmpPath = `${targetPath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tmpPath, fileBuffer);
  await fs.rename(tmpPath, targetPath);
  return {
    pdfPath: `assets/documents/${storedName}`,
    pdfName: sanitizePdfDisplayName(rawName, `${prefix}-${id}`),
    pdfSizeBytes: fileBuffer.length,
    pdfUpdatedAt: new Date().toISOString(),
  };
}

async function readArticlesUnlocked(): Promise<ArticleRecord[]> {
  const fromPublic = await readJsonArrayFile<ArticleRecord>(PUBLIC_ARTICLES_FILE);
  if (fromPublic !== null) {
    return sortNewestEntryFirst(fromPublic);
  }
  const existing = await readJsonArrayFile<ArticleRecord>(ARTICLES_FILE);
  if (existing === null) {
    await writeJsonAtomic(ARTICLES_FILE, SEED_ARTICLES);
    await syncPublicArticles(SEED_ARTICLES);
    return sortNewestEntryFirst(SEED_ARTICLES);
  }
  return sortNewestEntryFirst(existing);
}

async function readCaseStudiesUnlocked(): Promise<CaseStudyRecord[]> {
  const fromPublic = await readJsonArrayFile<CaseStudyRecord>(PUBLIC_CASE_STUDIES_FILE);
  if (fromPublic !== null) {
    return sortNewestEntryFirst(fromPublic.map((item) => enforceLockedCaseStudyDate(item)));
  }
  const existing = await readJsonArrayFile<CaseStudyRecord>(CASE_STUDIES_FILE);
  if (existing === null) {
    const seeded: CaseStudyRecord[] = [];
    await writeJsonAtomic(CASE_STUDIES_FILE, seeded);
    await syncPublicCaseStudies(seeded);
    return sortNewestEntryFirst(seeded);
  }
  return sortNewestEntryFirst(existing.map((item) => enforceLockedCaseStudyDate(item)));
}

async function deleteDocumentPdfFile(pdfPath?: string): Promise<void> {
  if (!pdfPath || typeof pdfPath !== 'string') return;
  const prefix = 'assets/documents/';
  if (!pdfPath.startsWith(prefix)) return;
  const filename = pdfPath.slice(prefix.length);
  const targetPath = resolveSafeDocPdfPath(filename);
  if (!targetPath) return;
  await fs.unlink(targetPath).catch(() => undefined);
}

async function updateArticleById(
  id: string,
  input: {
    title: string;
    category: string;
    summary: string;
    content: string;
    tags: string[];
    coverImage?: string;
    coverCaption?: string;
  }
): Promise<ArticleRecord | null> {
  let updatedRecord: ArticleRecord | null = null;
  const wordCount = input.content
    .replace(/\[IMAGE(?:_PLACEHOLDER)?:[^\]]+\]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

  const task = articleWriteQueue.then(async () => {
    const current = await readArticlesUnlocked();
    const idx = current.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const existing = current[idx];
    const next: ArticleRecord = {
      ...existing,
      title: input.title,
      category: input.category,
      summary: input.summary,
      content: input.content,
      tags: input.tags,
      readTime,
      updatedAt: new Date().toISOString(),
    };
    if (input.coverImage) {
      next.coverImage = input.coverImage;
    } else {
      delete next.coverImage;
    }
    if (input.coverCaption) {
      next.coverCaption = input.coverCaption;
    } else {
      delete next.coverCaption;
    }
    const nextList = [...current];
    nextList[idx] = next;
    await writeJsonAtomic(ARTICLES_FILE, nextList);
    await syncPublicArticles(nextList);
    updatedRecord = next;
  });

  articleWriteQueue = task.catch(() => undefined);
  await task;
  return updatedRecord;
}

async function deleteArticleById(id: string): Promise<boolean> {
  let deleted = false;
  let removedPdfPath: string | undefined;
  const task = articleWriteQueue.then(async () => {
    const current = await readArticlesUnlocked();
    const target = current.find((item) => item.id === id);
    const filtered = current.filter((item) => item.id !== id);
    if (filtered.length !== current.length) {
      removedPdfPath = target?.pdfPath;
      await writeJsonAtomic(ARTICLES_FILE, filtered);
      await syncPublicArticles(filtered);
      deleted = true;
    }
  });

  articleWriteQueue = task.catch(() => undefined);
  await task;
  if (removedPdfPath) {
    await deleteDocumentPdfFile(removedPdfPath);
  }
  return deleted;
}

async function updateArticlePdfMeta(
  id: string,
  meta: { pdfPath: string; pdfName: string; pdfSizeBytes: number; pdfUpdatedAt: string } | null
): Promise<ArticleRecord | null> {
  let updatedRecord: ArticleRecord | null = null;
  let oldPdfPath: string | undefined;
  const task = articleWriteQueue.then(async () => {
    const current = await readArticlesUnlocked();
    const idx = current.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const existing = current[idx];
    oldPdfPath = existing.pdfPath;
    const next: ArticleRecord = { ...existing };
    if (meta) {
      next.pdfPath = meta.pdfPath;
      next.pdfName = meta.pdfName;
      next.pdfSizeBytes = meta.pdfSizeBytes;
      next.pdfUpdatedAt = meta.pdfUpdatedAt;
    } else {
      delete next.pdfPath;
      delete next.pdfName;
      delete next.pdfSizeBytes;
      delete next.pdfUpdatedAt;
    }
    const nextList = [...current];
    nextList[idx] = next;
    await writeJsonAtomic(ARTICLES_FILE, nextList);
    await syncPublicArticles(nextList);
    updatedRecord = next;
  });

  articleWriteQueue = task.catch(() => undefined);
  await task;
  if (updatedRecord && oldPdfPath && (!meta || oldPdfPath !== meta.pdfPath)) {
    await deleteDocumentPdfFile(oldPdfPath);
  }
  return updatedRecord;
}

async function getCaseStudies(): Promise<CaseStudyRecord[]> {
  const fromPublic = await readJsonArrayFile<CaseStudyRecord>(PUBLIC_CASE_STUDIES_FILE);
  if (fromPublic !== null) {
    return sortNewestEntryFirst(fromPublic.map((item) => enforceLockedCaseStudyDate(item)));
  }
  const existing = await readJsonArrayFile<CaseStudyRecord>(CASE_STUDIES_FILE);
  if (existing === null) {
    let seeded: CaseStudyRecord[] = [];
    const task = caseStudyWriteQueue.then(async () => {
      const checkAgain = await readJsonArrayFile<CaseStudyRecord>(CASE_STUDIES_FILE);
      if (checkAgain !== null) {
        seeded = checkAgain;
        return;
      }
      await writeJsonAtomic(CASE_STUDIES_FILE, seeded);
      await syncPublicCaseStudies(seeded);
    });
    caseStudyWriteQueue = task.catch(() => undefined);
    await task;
    return sortNewestEntryFirst(seeded.map((item) => enforceLockedCaseStudyDate(item)));
  }
  return sortNewestEntryFirst(existing.map((item) => enforceLockedCaseStudyDate(item)));
}

async function createCaseStudy(input: {
  title: string;
  category: string;
  badge: string;
  summary: string;
  role: string;
  domain: string;
  team: string;
  governance: string;
  content: string;
  tags: string[];
  coverImage?: string;
  coverCaption?: string;
}): Promise<CaseStudyRecord> {
  const newItem: CaseStudyRecord = {
    id: `cs_${crypto.randomUUID()}`,
    title: input.title,
    category: input.category,
    badge: input.badge,
    summary: input.summary,
    role: input.role,
    domain: input.domain,
    team: input.team,
    governance: input.governance,
    content: input.content,
    tags: input.tags,
    ...(input.coverImage ? { coverImage: input.coverImage } : {}),
    ...(input.coverCaption ? { coverCaption: input.coverCaption } : {}),
    readTime: estimateReadTime(input.content),
    author: 'Pradeep Dhote',
    publishedAt: new Date().toISOString(),
    addedAt: new Date().toISOString(),
  };

  const task = caseStudyWriteQueue.then(async () => {
    const current = await readCaseStudiesUnlocked();
    const updated = [newItem, ...current];
    await writeJsonAtomic(CASE_STUDIES_FILE, updated);
    await syncPublicCaseStudies(updated);
  });

  caseStudyWriteQueue = task.catch(() => undefined);
  await task;
  return newItem;
}

async function updateCaseStudyById(
  id: string,
  input: {
    title: string;
    category: string;
    badge: string;
    summary: string;
    role: string;
    domain: string;
    team: string;
    governance: string;
    content: string;
    tags: string[];
    coverImage?: string;
    coverCaption?: string;
  }
): Promise<CaseStudyRecord | null> {
  let updatedRecord: CaseStudyRecord | null = null;
  const task = caseStudyWriteQueue.then(async () => {
    const current = await readCaseStudiesUnlocked();
    const idx = current.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const existing = current[idx];
    const next: CaseStudyRecord = {
      ...existing,
      title: input.title,
      category: input.category,
      badge: input.badge,
      summary: input.summary,
      role: input.role,
      domain: input.domain,
      team: input.team,
      governance: input.governance,
      content: input.content,
      tags: input.tags,
      readTime: estimateReadTime(input.content),
      updatedAt: new Date().toISOString(),
    };
    if (input.coverImage) {
      next.coverImage = input.coverImage;
    } else {
      delete next.coverImage;
    }
    if (input.coverCaption) {
      next.coverCaption = input.coverCaption;
    } else {
      delete next.coverCaption;
    }
    const finalized = enforceLockedCaseStudyDate(next, existing);
    const nextList = [...current];
    nextList[idx] = finalized;
    await writeJsonAtomic(CASE_STUDIES_FILE, nextList);
    await syncPublicCaseStudies(nextList);
    updatedRecord = finalized;
  });

  caseStudyWriteQueue = task.catch(() => undefined);
  await task;
  return updatedRecord;
}

async function deleteCaseStudyById(id: string): Promise<boolean> {
  let deleted = false;
  let removedPdfPath: string | undefined;
  const task = caseStudyWriteQueue.then(async () => {
    const current = await readCaseStudiesUnlocked();
    const target = current.find((item) => item.id === id);
    const filtered = current.filter((item) => item.id !== id);
    if (filtered.length !== current.length) {
      removedPdfPath = target?.pdfPath;
      await writeJsonAtomic(CASE_STUDIES_FILE, filtered);
      await syncPublicCaseStudies(filtered);
      deleted = true;
    }
  });

  caseStudyWriteQueue = task.catch(() => undefined);
  await task;
  if (removedPdfPath) {
    await deleteDocumentPdfFile(removedPdfPath);
  }
  return deleted;
}

async function updateCaseStudyPdfMeta(
  id: string,
  meta: { pdfPath: string; pdfName: string; pdfSizeBytes: number; pdfUpdatedAt: string } | null
): Promise<CaseStudyRecord | null> {
  let updatedRecord: CaseStudyRecord | null = null;
  let oldPdfPath: string | undefined;
  const task = caseStudyWriteQueue.then(async () => {
    const current = await readCaseStudiesUnlocked();
    const idx = current.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const existing = current[idx];
    oldPdfPath = existing.pdfPath;
    const next: CaseStudyRecord = { ...existing, updatedAt: new Date().toISOString() };
    if (meta) {
      next.pdfPath = meta.pdfPath;
      next.pdfName = meta.pdfName;
      next.pdfSizeBytes = meta.pdfSizeBytes;
      next.pdfUpdatedAt = meta.pdfUpdatedAt;
    } else {
      delete next.pdfPath;
      delete next.pdfName;
      delete next.pdfSizeBytes;
      delete next.pdfUpdatedAt;
    }
    const finalized = enforceLockedCaseStudyDate(next, existing);
    const nextList = [...current];
    nextList[idx] = finalized;
    await writeJsonAtomic(CASE_STUDIES_FILE, nextList);
    await syncPublicCaseStudies(nextList);
    updatedRecord = finalized;
  });

  caseStudyWriteQueue = task.catch(() => undefined);
  await task;
  if (updatedRecord && oldPdfPath && (!meta || oldPdfPath !== meta.pdfPath)) {
    await deleteDocumentPdfFile(oldPdfPath);
  }
  return updatedRecord;
}

function extractYouTubeVideoId(rawUrl: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
    return null;
  }

  let candidateId: string | null = null;

  if (host === 'youtu.be') {
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    candidateId = segment || null;
  } else {
    const vParam = parsed.searchParams.get('v');
    if (vParam) {
      candidateId = vParam;
    } else {
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        segments.length >= 2 &&
        (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live')
      ) {
        candidateId = segments[1];
      }
    }
  }

  if (!candidateId || !YOUTUBE_VIDEO_ID_REGEX.test(candidateId)) {
    return null;
  }

  return candidateId;
}

async function getPodcasts(): Promise<PodcastRecord[]> {
  const existing = await readJsonArrayFile<PodcastRecord>(PODCASTS_FILE);
  if (existing === null) {
    return [];
  }
  return [...existing].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

async function createPodcast(input: {
  videoId: string;
  title: string;
  topic: string;
  description: string;
  duration: string;
}): Promise<PodcastRecord> {
  const newPodcast: PodcastRecord = {
    id: `pod_${crypto.randomUUID()}`,
    videoId: input.videoId,
    youtubeUrl: `https://www.youtube.com/watch?v=${input.videoId}`,
    title: input.title,
    topic: input.topic,
    description: input.description,
    duration: input.duration || 'Video Episode',
    publishedAt: new Date().toISOString(),
  };

  const task = podcastWriteQueue.then(async () => {
    const current = await getPodcasts();
    const updated = [newPodcast, ...current];
    await writeJsonAtomic(PODCASTS_FILE, updated);
    await syncPublicPodcasts(updated);
  });

  podcastWriteQueue = task.catch(() => undefined);
  await task;
  return newPodcast;
}

async function deletePodcastById(id: string): Promise<boolean> {
  let deleted = false;
  const task = podcastWriteQueue.then(async () => {
    const current = await getPodcasts();
    const filtered = current.filter((item) => item.id !== id);
    if (filtered.length !== current.length) {
      await writeJsonAtomic(PODCASTS_FILE, filtered);
      await syncPublicPodcasts(filtered);
      deleted = true;
    }
  });

  podcastWriteQueue = task.catch(() => undefined);
  await task;
  return deleted;
}

function sanitizeResumeDisplayName(rawHeader: unknown, fallbackExt: '.pdf' | '.docx'): string {
  let decoded = '';
  if (typeof rawHeader === 'string' && rawHeader.trim().length > 0) {
    try {
      decoded = decodeURIComponent(rawHeader.trim());
    } catch {
      decoded = rawHeader.trim();
    }
  }
  const base = path.basename(decoded).replace(/[^a-zA-Z0-9._ -]/g, '_').trim();
  const stem = base.replace(/\.(pdf|docx)$/i, '').replace(/^[._-]+|[._-]+$/g, '').slice(0, 90);
  return `${stem || 'Pradeep_Dhote_Executive_Resume'}${fallbackExt}`;
}

function detectAllowedResumeFormat(
  buf: Buffer,
  rawName: string
): { storedName: 'resume-uploaded.pdf' | 'resume-uploaded.docx'; ext: '.pdf' | '.docx'; mimeType: string } | null {
  if (buf.length < 5 || buf.length > MAX_RESUME_BYTES) return null;

  // PDF magic bytes: %PDF- (allow optional leading whitespace/BOM within first 1024 bytes per PDF spec)
  const pdfMagicOffset = buf.subarray(0, Math.min(buf.length, 1024)).indexOf(Buffer.from('%PDF-'));
  if (pdfMagicOffset !== -1) {
    return {
      storedName: 'resume-uploaded.pdf',
      ext: '.pdf',
      mimeType: 'application/pdf',
    };
  }

  // DOCX magic bytes: PK\x03\x04 and .docx extension
  const isZipHeader = buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  if (isZipHeader && /\.docx$/i.test(rawName)) {
    return {
      storedName: 'resume-uploaded.docx',
      ext: '.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    };
  }

  return null;
}

async function resolveStoredResumePath(storedName: 'resume-uploaded.pdf' | 'resume-uploaded.docx'): Promise<string | null> {
  const candidates = [path.join(PUBLIC_DOCS_DIR, storedName), path.join(DATA_DIR, storedName)];
  for (const candidate of candidates) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // Check next candidate location
    }
  }
  return null;
}

async function readResumeMeta(): Promise<ResumeMetaRecord | null> {
  const metaCandidates = [PUBLIC_RESUME_META_FILE, RESUME_META_FILE];
  for (const metaPath of metaCandidates) {
    try {
      const raw = await fs.readFile(metaPath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<ResumeMetaRecord> | null;
      if (
        !parsed ||
        (parsed.storedName !== 'resume-uploaded.pdf' && parsed.storedName !== 'resume-uploaded.docx') ||
        typeof parsed.originalName !== 'string' ||
        typeof parsed.mimeType !== 'string' ||
        typeof parsed.sizeBytes !== 'number'
      ) {
        continue;
      }

      const filePath = await resolveStoredResumePath(parsed.storedName);
      if (!filePath) {
        continue;
      }

      return {
        originalName: parsed.originalName,
        storedName: parsed.storedName,
        mimeType: parsed.mimeType,
        sizeBytes: parsed.sizeBytes,
        uploadedAt: typeof parsed.uploadedAt === 'string' ? parsed.uploadedAt : new Date().toISOString(),
        storedPath: filePath,
      };
    } catch {
      // Try next metadata location
    }
  }
  return null;
}

async function saveUploadedResume(
  fileBuffer: Buffer,
  rawName: string,
  format: { storedName: 'resume-uploaded.pdf' | 'resume-uploaded.docx'; ext: '.pdf' | '.docx'; mimeType: string }
): Promise<ResumeMetaRecord> {
  const safeOriginalName = sanitizeResumeDisplayName(rawName, format.ext);
  const record: ResumeMetaRecord = {
    originalName: safeOriginalName,
    storedName: format.storedName,
    mimeType: format.mimeType,
    sizeBytes: fileBuffer.length,
    uploadedAt: new Date().toISOString(),
  };

  const task = resumeWriteQueue.then(async () => {
    await fs.mkdir(PUBLIC_DOCS_DIR, { recursive: true });
    await fs.mkdir(PUBLIC_DATA_DIR, { recursive: true });
    const targetPath = path.join(PUBLIC_DOCS_DIR, format.storedName);
    const tmpFilePath = `${targetPath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    await fs.writeFile(tmpFilePath, fileBuffer);
    await fs.rename(tmpFilePath, targetPath);

    const otherStoredName =
      format.storedName === 'resume-uploaded.pdf' ? 'resume-uploaded.docx' : 'resume-uploaded.pdf';
    await fs.unlink(path.join(PUBLIC_DOCS_DIR, otherStoredName)).catch(() => undefined);
    await fs.unlink(path.join(DATA_DIR, 'resume-uploaded.pdf')).catch(() => undefined);
    await fs.unlink(path.join(DATA_DIR, 'resume-uploaded.docx')).catch(() => undefined);

    await writeJsonAtomic(PUBLIC_RESUME_META_FILE, record);
    await fs.unlink(RESUME_META_FILE).catch(() => undefined);
  });

  resumeWriteQueue = task.catch(() => undefined);
  await task;
  return record;
}

async function deleteUploadedResume(): Promise<boolean> {
  let deleted = false;
  const task = resumeWriteQueue.then(async () => {
    const existing = await readResumeMeta();
    if (existing) deleted = true;
    await fs.unlink(path.join(PUBLIC_DOCS_DIR, 'resume-uploaded.pdf')).catch(() => undefined);
    await fs.unlink(path.join(PUBLIC_DOCS_DIR, 'resume-uploaded.docx')).catch(() => undefined);
    await fs.unlink(path.join(DATA_DIR, 'resume-uploaded.pdf')).catch(() => undefined);
    await fs.unlink(path.join(DATA_DIR, 'resume-uploaded.docx')).catch(() => undefined);
    await fs.unlink(PUBLIC_RESUME_META_FILE).catch(() => undefined);
    await fs.unlink(RESUME_META_FILE).catch(() => undefined);
  });

  resumeWriteQueue = task.catch(() => undefined);
  await task;
  return deleted;
}

async function startServer(): Promise<void> {
  const app = express();
  const smallJsonParser = express.json({ limit: '64kb' });
  const articleJsonParser = express.json({ limit: '6mb' });

  app.use((req: Request, res: Response, next: NextFunction) => {
    const isBinaryUploadRoute =
      (req.path === '/api/resume' && req.method === 'POST') ||
      (/^\/api\/(articles|case-studies)\/[a-zA-Z0-9_-]{4,64}\/pdf$/.test(req.path) &&
        req.method === 'POST');
    if (isBinaryUploadRoute) {
      next();
      return;
    }
    const isLargeJsonRoute =
      (req.path === '/api/articles' && req.method === 'POST') ||
      (/^\/api\/articles\/[a-zA-Z0-9_-]{4,64}$/.test(req.path) && req.method === 'PUT') ||
      (req.path === '/api/case-studies' && req.method === 'POST') ||
      (/^\/api\/case-studies\/[a-zA-Z0-9_-]{4,64}$/.test(req.path) && req.method === 'PUT');
    if (isLargeJsonRoute) {
      articleJsonParser(req, res, next);
      return;
    }
    smallJsonParser(req, res, next);
  });

  /* ---------- Newsletter Subscription ---------- */
  app.post('/api/newsletter/subscribe', async (req: Request, res: Response) => {
    const body = req.body as { email?: unknown; sourcePage?: unknown } | undefined;

    if (!body || typeof body.email !== 'string') {
      res.status(400).json({
        error: 'Please enter a valid work or corporate email address.',
      });
      return;
    }

    const normalizedEmail = body.email.trim().toLowerCase();
    if (
      normalizedEmail.length === 0 ||
      normalizedEmail.length > 254 ||
      !EMAIL_REGEX.test(normalizedEmail)
    ) {
      res.status(400).json({
        error: 'Please enter a valid work or corporate email address.',
      });
      return;
    }

    const sourcePage =
      typeof body.sourcePage === 'string' && body.sourcePage.trim().length > 0
        ? body.sourcePage.trim().slice(0, 120)
        : '/';

    try {
      const result = await persistSubscriber(normalizedEmail, sourcePage);
      if (result.status === 'already_subscribed') {
        res.status(200).json({
          status: 'already_subscribed',
          message: 'You are already subscribed to Executive Insights whitepaper releases.',
        });
        return;
      }

      res.status(201).json({
        status: 'subscribed',
        message:
          'Subscribed. Upcoming Telecom AI & Private 5G whitepapers will be sent to your inbox.',
      });
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      res.status(500).json({
        error: 'Unable to save your subscription right now. Please try again shortly.',
      });
    }
  });

  /* ---------- Author Studio Authentication ---------- */
  app.get('/api/author/status', async (req: Request, res: Response) => {
    const envPasscode = getEnvAuthorPasscode();
    const storedAuth = envPasscode ? null : await readAuthorAuth();
    const token = extractBearerToken(req);
    const expiry = token ? activeSessions.get(token) : undefined;
    const authenticated = Boolean(expiry && expiry > Date.now());

    res.json({
      configured: Boolean(envPasscode) || Boolean(storedAuth),
      envManaged: Boolean(envPasscode),
      authenticated,
    });
  });

  app.post('/api/author/setup', async (req: Request, res: Response) => {
    const envPasscode = getEnvAuthorPasscode();
    if (envPasscode) {
      res.status(409).json({
        error: 'Author passcode is already configured in environment settings. Please sign in.',
      });
      return;
    }

    const body = req.body as { passcode?: unknown } | undefined;
    if (!body || typeof body.passcode !== 'string') {
      res.status(400).json({ error: 'Please provide a passcode (at least 6 characters).' });
      return;
    }

    const passcode = body.passcode.trim();
    if (passcode.length < 6 || passcode.length > 128) {
      res.status(400).json({ error: 'Passcode must be between 6 and 128 characters.' });
      return;
    }

    let setupConflict = false;

    const task = authSetupQueue.then(async () => {
      const existing = await readAuthorAuth();
      if (existing) {
        setupConflict = true;
        return;
      }

      await fs.mkdir(DATA_DIR, { recursive: true });
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = hashPasscodeScrypt(passcode, salt).toString('hex');
      const record: AuthorAuthRecord = {
        salt,
        hash,
        createdAt: new Date().toISOString(),
      };

      try {
        await fs.writeFile(AUTHOR_AUTH_FILE, JSON.stringify(record, null, 2), {
          encoding: 'utf8',
          flag: 'wx',
        });
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code === 'EEXIST') {
          setupConflict = true;
          return;
        }
        throw err;
      }
    });

    authSetupQueue = task.catch(() => undefined);
    await task;

    if (setupConflict) {
      res.status(409).json({
        error: 'Author passcode has already been set. Please sign in instead.',
      });
      return;
    }

    const session = issueSessionToken();
    res.status(201).json(session);
  });

  app.post('/api/author/login', async (req: Request, res: Response) => {
    const ipKey = getClientIpKey(req);
    if (!checkLoginRateLimit(ipKey)) {
      res.status(429).json({
        error: 'Too many failed attempts. Please wait 15 minutes and try again.',
      });
      return;
    }

    const body = req.body as { passcode?: unknown } | undefined;
    if (!body || typeof body.passcode !== 'string') {
      res.status(400).json({ error: 'Please enter your author passcode.' });
      return;
    }

    const passcode = body.passcode.trim();
    if (passcode.length === 0 || passcode.length > 128) {
      res.status(400).json({ error: 'Invalid author passcode.' });
      return;
    }

    const envPasscode = getEnvAuthorPasscode();
    let verified = false;

    if (envPasscode) {
      verified = crypto.timingSafeEqual(
        sha256Buffer(passcode),
        sha256Buffer(envPasscode)
      );
    } else {
      const storedAuth = await readAuthorAuth();
      if (!storedAuth) {
        res.status(404).json({
          error: 'No author passcode has been created yet. Set one to unlock Author Studio.',
        });
        return;
      }

      const candidateHash = hashPasscodeScrypt(passcode, storedAuth.salt);
      const expectedHash = Buffer.from(storedAuth.hash, 'hex');
      if (candidateHash.length === expectedHash.length) {
        verified = crypto.timingSafeEqual(candidateHash, expectedHash);
      }
    }

    if (!verified) {
      recordLoginFailure(ipKey);
      res.status(401).json({ error: 'Incorrect author passcode.' });
      return;
    }

    clearLoginFailures(ipKey);
    const session = issueSessionToken();
    res.json(session);
  });

  app.post('/api/author/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) {
      activeSessions.delete(token);
    }
    res.json({ ok: true });
  });

  /* ---------- Articles / Blogs CRUD ---------- */
  app.get('/api/articles', async (_req: Request, res: Response) => {
    try {
      const articles = await getArticles();
      res.json({ articles });
    } catch (error) {
      console.error('Failed to read articles:', error);
      res.status(500).json({ error: 'Unable to load articles right now.' });
    }
  });

  function validateArticlePayload(rawBody: unknown): {
    error?: string;
    value?: {
      title: string;
      category: string;
      summary: string;
      content: string;
      tags: string[];
      coverImage?: string;
      coverCaption?: string;
    };
  } {
    const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<string, unknown>;
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
    const content = typeof body.content === 'string' ? body.content.trim() : '';
    const rawCover = typeof body.coverImage === 'string' ? body.coverImage.trim() : '';
    const coverImage = sanitizeArticleImageUrl(rawCover);
    const coverCaption =
      typeof body.coverCaption === 'string' ? body.coverCaption.trim().slice(0, 220) : '';

    if (rawCover.length > 0 && !coverImage) {
      return {
        error:
          'Cover image must be a valid https:// URL, assets/images/ path, or PNG/JPG/WebP image under 1.5 MB.',
      };
    }
    if (title.length < 3 || title.length > 160) {
      return { error: 'Title must be between 3 and 160 characters.' };
    }
    if (category.length < 2 || category.length > 50) {
      return { error: 'Category must be between 2 and 50 characters.' };
    }
    if (summary.length < 10 || summary.length > 360) {
      return { error: 'Summary must be between 10 and 360 characters.' };
    }
    if (content.length < 20 || content.length > 2_000_000) {
      return { error: 'Article content must be between 20 and 2,000,000 characters.' };
    }

    let tags: string[] = [];
    if (Array.isArray(body.tags)) {
      tags = body.tags
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim())
        .filter((item) => item.length > 0 && item.length <= 36)
        .slice(0, 8);
    }

    return {
      value: {
        title,
        category,
        summary,
        content,
        tags,
        ...(coverImage ? { coverImage } : {}),
        ...(coverCaption ? { coverCaption } : {}),
      },
    };
  }

  app.post('/api/articles', requireAuthorAuth, async (req: Request, res: Response) => {
    const parsed = validateArticlePayload(req.body);
    if (parsed.error || !parsed.value) {
      res.status(400).json({ error: parsed.error || 'Invalid article data.' });
      return;
    }

    try {
      const article = await createArticle(parsed.value);
      res.status(201).json({ article });
    } catch (error) {
      console.error('Failed to create article:', error);
      res.status(500).json({ error: 'Unable to publish article right now.' });
    }
  });

  app.put('/api/articles/:id', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid article identifier.' });
      return;
    }
    const parsed = validateArticlePayload(req.body);
    if (parsed.error || !parsed.value) {
      res.status(400).json({ error: parsed.error || 'Invalid article data.' });
      return;
    }

    try {
      const updated = await updateArticleById(id, parsed.value);
      if (!updated) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }
      res.json({ article: updated });
    } catch (error) {
      console.error('Failed to update article:', error);
      res.status(500).json({ error: 'Unable to update article right now.' });
    }
  });

  app.delete('/api/articles/:id', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid article identifier.' });
      return;
    }

    try {
      const deleted = await deleteArticleById(id);
      if (!deleted) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }
      res.json({ deleted: true, id });
    } catch (error) {
      console.error('Failed to delete article:', error);
      res.status(500).json({ error: 'Unable to delete article right now.' });
    }
  });

  const docPdfRawParser = express.raw({
    type: ['application/pdf', 'application/octet-stream'],
    limit: '10mb',
  });

  app.post(
    '/api/articles/:id/pdf',
    requireAuthorAuth,
    docPdfRawParser,
    async (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!SAFE_ID_REGEX.test(id)) {
        res.status(400).json({ error: 'Invalid article identifier.' });
        return;
      }
      if (!isValidPdfBuffer(req.body)) {
        res.status(400).json({ error: 'Please upload a valid PDF file (up to 10 MB).' });
        return;
      }
      try {
        const articles = await getArticles();
        if (!articles.some((a) => a.id === id)) {
          res.status(404).json({ error: 'Article not found.' });
          return;
        }
        const rawName = req.get('x-document-filename') || `${id}.pdf`;
        const meta = await saveDocumentPdfFile('art', id, req.body, rawName);
        const updated = await updateArticlePdfMeta(id, meta);
        if (!updated) {
          await deleteDocumentPdfFile(meta.pdfPath);
          res.status(404).json({ error: 'Article not found.' });
          return;
        }
        res.status(201).json({ article: updated });
      } catch (error) {
        console.error('Failed to upload article PDF:', error);
        res.status(500).json({ error: 'Unable to save attached PDF right now.' });
      }
    }
  );

  app.delete('/api/articles/:id/pdf', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid article identifier.' });
      return;
    }
    try {
      const updated = await updateArticlePdfMeta(id, null);
      if (!updated) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }
      res.json({ article: updated });
    } catch (error) {
      console.error('Failed to remove article PDF:', error);
      res.status(500).json({ error: 'Unable to remove attached PDF right now.' });
    }
  });

  /* ---------- Case Studies & Architecture Briefs CRUD ---------- */
  function validateCaseStudyPayload(rawBody: unknown): {
    error?: string;
    value?: {
      title: string;
      category: string;
      badge: string;
      summary: string;
      role: string;
      domain: string;
      team: string;
      governance: string;
      content: string;
      tags: string[];
      coverImage?: string;
      coverCaption?: string;
    };
  } {
    const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<string, unknown>;
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const category = typeof body.category === 'string' ? body.category.trim() : '';
    const badge = typeof body.badge === 'string' ? body.badge.trim().slice(0, 60) : '';
    const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
    const role = typeof body.role === 'string' ? body.role.trim().slice(0, 80) : '';
    const domain = typeof body.domain === 'string' ? body.domain.trim().slice(0, 80) : '';
    const team = typeof body.team === 'string' ? body.team.trim().slice(0, 80) : '';
    const governance = typeof body.governance === 'string' ? body.governance.trim().slice(0, 100) : '';
    const content = typeof body.content === 'string' ? body.content.trim() : '';
    const rawCover = typeof body.coverImage === 'string' ? body.coverImage.trim() : '';
    const coverImage = sanitizeArticleImageUrl(rawCover);
    const coverCaption =
      typeof body.coverCaption === 'string' ? body.coverCaption.trim().slice(0, 220) : '';

    if (rawCover.length > 0 && !coverImage) {
      return {
        error:
          'Cover image must be a valid https:// URL, assets/images/ path, or PNG/JPG/WebP image under 1.5 MB.',
      };
    }
    if (title.length < 3 || title.length > 160) {
      return { error: 'Title must be between 3 and 160 characters.' };
    }
    if (category.length < 2 || category.length > 50) {
      return { error: 'Category must be between 2 and 50 characters.' };
    }
    if (summary.length < 10 || summary.length > 360) {
      return { error: 'Summary must be between 10 and 360 characters.' };
    }
    if (content.length < 20 || content.length > 2_000_000) {
      return { error: 'Document content must be between 20 and 2,000,000 characters.' };
    }

    let tags: string[] = [];
    if (Array.isArray(body.tags)) {
      tags = body.tags
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim())
        .filter((item) => item.length > 0 && item.length <= 36)
        .slice(0, 8);
    }

    return {
      value: {
        title,
        category,
        badge: badge || 'Case Study',
        summary,
        role: role || 'Project / Delivery Lead',
        domain: domain || 'Technology & Telecom',
        team: team || 'Cross-Functional Team',
        governance: governance || 'PMP® & Agile',
        content,
        tags,
        ...(coverImage ? { coverImage } : {}),
        ...(coverCaption ? { coverCaption } : {}),
      },
    };
  }

  app.get('/api/case-studies', async (_req: Request, res: Response) => {
    try {
      const caseStudies = await getCaseStudies();
      res.json({ caseStudies });
    } catch (error) {
      console.error('Failed to read case studies:', error);
      res.status(500).json({ error: 'Unable to load case studies right now.' });
    }
  });

  app.post('/api/case-studies', requireAuthorAuth, async (req: Request, res: Response) => {
    const parsed = validateCaseStudyPayload(req.body);
    if (parsed.error || !parsed.value) {
      res.status(400).json({ error: parsed.error || 'Invalid case study data.' });
      return;
    }
    try {
      const caseStudy = await createCaseStudy(parsed.value);
      res.status(201).json({ caseStudy });
    } catch (error) {
      console.error('Failed to create case study:', error);
      res.status(500).json({ error: 'Unable to save case study right now.' });
    }
  });

  app.put('/api/case-studies/:id', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid case study identifier.' });
      return;
    }
    const parsed = validateCaseStudyPayload(req.body);
    if (parsed.error || !parsed.value) {
      res.status(400).json({ error: parsed.error || 'Invalid case study data.' });
      return;
    }
    try {
      const rawBody = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
      const existingList = await getCaseStudies();
      const existingItem = existingList.find((item) => item.id === id);
      const lockedDate = existingItem ? getLockedCaseStudyDate(id, existingItem) : getLockedCaseStudyDate(id);
      if (lockedDate) {
        const requestedPub = typeof rawBody.publishedAt === 'string' ? rawBody.publishedAt.trim() : '';
        const lockedMs = Date.parse(lockedDate);
        const requestedMs = requestedPub ? Date.parse(requestedPub) : Number.NaN;
        const pubChanged =
          Boolean(requestedPub) &&
          (requestedPub !== lockedDate && (Number.isNaN(requestedMs) || requestedMs !== lockedMs));
        if (pubChanged || rawBody.dateLocked === false) {
          res.status(400).json({
            error: 'The publication date for this document is locked to the original PDF date and cannot be changed.',
          });
          return;
        }
      }
      const updated = await updateCaseStudyById(id, parsed.value);
      if (!updated) {
        res.status(404).json({ error: 'Case study not found.' });
        return;
      }
      res.json({ caseStudy: updated });
    } catch (error) {
      console.error('Failed to update case study:', error);
      res.status(500).json({ error: 'Unable to update case study right now.' });
    }
  });

  app.delete('/api/case-studies/:id', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid case study identifier.' });
      return;
    }
    try {
      const deleted = await deleteCaseStudyById(id);
      if (!deleted) {
        res.status(404).json({ error: 'Case study not found.' });
        return;
      }
      res.json({ deleted: true, id });
    } catch (error) {
      console.error('Failed to delete case study:', error);
      res.status(500).json({ error: 'Unable to delete case study right now.' });
    }
  });

  app.post(
    '/api/case-studies/:id/pdf',
    requireAuthorAuth,
    docPdfRawParser,
    async (req: Request, res: Response) => {
      const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
      if (!SAFE_ID_REGEX.test(id)) {
        res.status(400).json({ error: 'Invalid case study identifier.' });
        return;
      }
      if (!isValidPdfBuffer(req.body)) {
        res.status(400).json({ error: 'Please upload a valid PDF file (up to 10 MB).' });
        return;
      }
      try {
        const list = await getCaseStudies();
        if (!list.some((item) => item.id === id)) {
          res.status(404).json({ error: 'Case study not found.' });
          return;
        }
        const rawName = req.get('x-document-filename') || `${id}.pdf`;
        const meta = await saveDocumentPdfFile('cs', id, req.body, rawName);
        const updated = await updateCaseStudyPdfMeta(id, meta);
        if (!updated) {
          await deleteDocumentPdfFile(meta.pdfPath);
          res.status(404).json({ error: 'Case study not found.' });
          return;
        }
        res.status(201).json({ caseStudy: updated });
      } catch (error) {
        console.error('Failed to upload case study PDF:', error);
        res.status(500).json({ error: 'Unable to save attached PDF right now.' });
      }
    }
  );

  app.delete('/api/case-studies/:id/pdf', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid case study identifier.' });
      return;
    }
    try {
      const updated = await updateCaseStudyPdfMeta(id, null);
      if (!updated) {
        res.status(404).json({ error: 'Case study not found.' });
        return;
      }
      res.json({ caseStudy: updated });
    } catch (error) {
      console.error('Failed to remove case study PDF:', error);
      res.status(500).json({ error: 'Unable to remove attached PDF right now.' });
    }
  });

  app.get('/api/documents/:filename', async (req: Request, res: Response) => {
    const filename = typeof req.params.filename === 'string' ? req.params.filename.trim() : '';
    const targetPath = resolveSafeDocPdfPath(filename);
    if (!targetPath) {
      res.status(400).json({ error: 'Invalid document filename.' });
      return;
    }
    try {
      const fileData = await fs.readFile(targetPath);
      const isDownload = req.query.download === '1';
      const safeHeaderName = filename.replace(/["\r\n]/g, '_');
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader(
        'Content-Disposition',
        `${isDownload ? 'attachment' : 'inline'}; filename="${safeHeaderName}"`
      );
      res.setHeader('Content-Length', String(fileData.length));
      res.send(fileData);
    } catch {
      res.status(404).json({ error: 'Document PDF not found.' });
    }
  });

  /* ---------- Podcasts & YouTube Videos CRUD ---------- */
  app.get('/api/podcasts', async (_req: Request, res: Response) => {
    try {
      const podcasts = await getPodcasts();
      res.json({ podcasts });
    } catch (error) {
      console.error('Failed to read podcasts:', error);
      res.status(500).json({ error: 'Unable to load podcast videos right now.' });
    }
  });

  app.post('/api/podcasts', requireAuthorAuth, async (req: Request, res: Response) => {
    const body = req.body as
      | {
          title?: unknown;
          youtubeUrl?: unknown;
          topic?: unknown;
          description?: unknown;
          duration?: unknown;
        }
      | undefined;

    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    const rawYoutubeUrl = typeof body?.youtubeUrl === 'string' ? body.youtubeUrl.trim() : '';
    const topic = typeof body?.topic === 'string' ? body.topic.trim() : '';
    const description = typeof body?.description === 'string' ? body.description.trim() : '';
    const duration = typeof body?.duration === 'string' ? body.duration.trim().slice(0, 20) : '';

    const videoId = extractYouTubeVideoId(rawYoutubeUrl);
    if (!videoId) {
      res.status(400).json({
        error: 'Please enter a valid YouTube video URL (youtube.com/watch?v=... or youtu.be/...).',
      });
      return;
    }

    if (title.length < 3 || title.length > 160) {
      res.status(400).json({ error: 'Video title must be between 3 and 160 characters.' });
      return;
    }
    if (topic.length < 2 || topic.length > 50) {
      res.status(400).json({ error: 'Topic must be between 2 and 50 characters.' });
      return;
    }
    if (description.length < 10 || description.length > 600) {
      res.status(400).json({ error: 'Description must be between 10 and 600 characters.' });
      return;
    }

    try {
      const podcast = await createPodcast({
        videoId,
        title,
        topic,
        description,
        duration,
      });
      res.status(201).json({ podcast });
    } catch (error) {
      console.error('Failed to add podcast video:', error);
      res.status(500).json({ error: 'Unable to add YouTube episode right now.' });
    }
  });

  app.delete('/api/podcasts/:id', requireAuthorAuth, async (req: Request, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!SAFE_ID_REGEX.test(id)) {
      res.status(400).json({ error: 'Invalid podcast identifier.' });
      return;
    }

    try {
      const deleted = await deletePodcastById(id);
      if (!deleted) {
        res.status(404).json({ error: 'Podcast episode not found.' });
        return;
      }
      res.json({ deleted: true, id });
    } catch (error) {
      console.error('Failed to delete podcast video:', error);
      res.status(500).json({ error: 'Unable to delete podcast episode right now.' });
    }
  });

  /* ---------- Executive Resume Upload / Download API ---------- */
  app.get('/api/resume/status', async (_req: Request, res: Response) => {
    const meta = await readResumeMeta();
    if (!meta) {
      res.setHeader('Cache-Control', 'no-cache');
      res.json({ uploaded: false });
      return;
    }
    res.setHeader('Cache-Control', 'no-cache');
    res.json({
      uploaded: true,
      resume: {
        originalName: meta.originalName,
        storedName: meta.storedName,
        mimeType: meta.mimeType,
        sizeBytes: meta.sizeBytes,
        uploadedAt: meta.uploadedAt,
      },
    });
  });

  app.get('/api/resume/download', async (req: Request, res: Response) => {
    const meta = await readResumeMeta();
    if (!meta || !meta.storedPath) {
      res.status(404).json({ error: 'No resume file has been uploaded yet.' });
      return;
    }

    try {
      const fileData = await fs.readFile(meta.storedPath);
      const safeHeaderFilename = meta.originalName.replace(/["\r\n]/g, '_');
      const inlineRequested = req.query.inline === '1' && meta.mimeType === 'application/pdf';
      res.setHeader('Content-Type', meta.mimeType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader(
        'Content-Disposition',
        `${inlineRequested ? 'inline' : 'attachment'}; filename="${safeHeaderFilename}"`
      );
      res.setHeader('Content-Length', String(fileData.length));
      res.send(fileData);
    } catch {
      res.status(404).json({ error: 'Uploaded resume file could not be found.' });
    }
  });

  const resumeRawParser = express.raw({
    type: () => true,
    limit: '8mb',
  });

  app.post(
    '/api/resume',
    requireAuthorAuth,
    (req: Request, res: Response, next: NextFunction) => {
      resumeRawParser(req, res, (err: unknown) => {
        if (err) {
          const statusErr = err as { type?: string; status?: number } | null;
          if (statusErr && (statusErr.type === 'entity.too.large' || statusErr.status === 413)) {
            res.status(413).json({ error: 'File exceeds the 8 MB maximum upload size.' });
            return;
          }
          res.status(400).json({ error: 'Could not read uploaded resume file. Please try again.' });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({
          error: 'Please select a valid PDF or DOCX resume file (up to 8 MB).',
        });
        return;
      }

      const rawNameHeader = req.get('x-resume-filename') || 'resume.pdf';
      let decodedName = rawNameHeader;
      try {
        decodedName = decodeURIComponent(rawNameHeader);
      } catch {
        decodedName = rawNameHeader;
      }

      const detected = detectAllowedResumeFormat(req.body, decodedName);
      if (!detected) {
        res.status(400).json({
          error: 'Unsupported file format. Please upload a valid PDF (.pdf) or Word (.docx) file up to 8 MB.',
        });
        return;
      }

      try {
        const saved = await saveUploadedResume(req.body, decodedName, detected);
        res.status(201).json({
          uploaded: true,
          resume: {
            originalName: saved.originalName,
            storedName: saved.storedName,
            mimeType: saved.mimeType,
            sizeBytes: saved.sizeBytes,
            uploadedAt: saved.uploadedAt,
          },
        });
      } catch (error) {
        console.error('Failed to save uploaded resume:', error);
        res.status(500).json({ error: 'Unable to save resume right now. Please try again.' });
      }
    }
  );

  app.delete('/api/resume', requireAuthorAuth, async (_req: Request, res: Response) => {
    try {
      const deleted = await deleteUploadedResume();
      res.json({ deleted });
    } catch (error) {
      console.error('Failed to delete uploaded resume:', error);
      res.status(500).json({ error: 'Unable to delete uploaded resume right now.' });
    }
  });

  // Serve uploaded document PDFs safely in both dev and production (even before rebuild)
  app.get('/assets/documents/:filename', async (req: Request, res: Response, next: NextFunction) => {
    const filename = typeof req.params.filename === 'string' ? req.params.filename.trim() : '';
    const targetPath = resolveSafeDocPdfPath(filename);
    if (!targetPath) {
      res.status(400).json({ error: 'Invalid document filename.' });
      return;
    }
    try {
      const fileData = await fs.readFile(targetPath);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Content-Length', String(fileData.length));
      res.send(fileData);
    } catch {
      res.status(404).json({ error: 'Document PDF not found.' });
    }
  });

  // Never allow unmatched API or uploaded-document paths (including raw `..`) to fall through
  app.use(['/api', '/assets/documents'], (req: Request, res: Response) => {
    const rawUrl = req.originalUrl || '';
    if (/(?:^|\/)\.\.(?:\/|$)|%2e%2e/i.test(rawUrl)) {
      res.status(400).json({ error: 'Invalid path.' });
      return;
    }
    res.status(404).json({ error: 'Not found.' });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use(vite.middlewares);
  }

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    const statusErr = err as { type?: string; status?: number } | null;
    if (statusErr && (statusErr.type === 'entity.too.large' || statusErr.status === 413)) {
      if (req.path.startsWith('/api/')) {
        res.status(413).json({ error: 'Uploaded file or payload exceeds the maximum allowed size.' });
        return;
      }
    }
    next(err);
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
