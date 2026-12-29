"""Generate the portfolio CVs (Python 3 + reportlab; optional Carlito fonts).

Run: python apps/portfolio/scripts/generate-cvs.py
"""
from pathlib import Path
import os
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit

OUT = Path(__file__).resolve().parents[1] / 'public'
FONT_DIR = Path(os.environ.get('CV_FONT_DIR', '/usr/share/fonts/truetype/artifacts/carlito'))
REG, BOLD = 'Helvetica', 'Helvetica-Bold'
if (FONT_DIR / 'Carlito_400Regular.ttf').exists() and (FONT_DIR / 'Carlito_700Bold.ttf').exists():
    REG, BOLD = 'Carlito', 'Carlito-Bold'
    pdfmetrics.registerFont(TTFont(REG, str(FONT_DIR / 'Carlito_400Regular.ttf')))
    pdfmetrics.registerFont(TTFont(BOLD, str(FONT_DIR / 'Carlito_700Bold.ttf')))

W, H = A4
M = 36
INK, SECOND, LINE = '#1c2026', '#46505b', '#c7cdd3'
SITE = 'https://shabirkhan.rabtx.dev'
GITHUB = 'https://github.com/shabirkhan-dev'
JOBS = [
    ('Senior Frontend Lead (Contract) | Nexora AI Ltd', 'Aug–Nov 2026',
     'Auspira, NEC contract-management SaaS for a UK client · Remote',
     ['Led five frontend engineers, coordinated design and QA, and owned the Next.js 15 / React 19 frontend architecture.',
      'Moved to a modular monolith with shared components, reducing duplicated code by over 50%.',
      'Introduced bundle-size, architecture and lint checks, CI tests and safe AI coding-agent workflows.']),
    ('Frontend Engineer, Web & Mobile | Kansai Group', 'May 2024–Jun 2026',
     'Part-time contract · Osaka-based vehicle exporter · Remote',
     ['Built the React Native (Expo) app, Next.js vehicle listing site and admin panel with real-time inventory.',
      'Halved API payloads using per-screen responses; designed reconnect and resync for interrupted connections.']),
    ('Lead Frontend Engineer | Excelorithm LLC', 'May 2023–Jul 2025',
     'BullseyeEngagement, a US HR platform used by PepsiCo, Intel and Emory University',
     ['Led a frontend rebuild in a seven-person team with Next.js, React Query and Tailwind.',
      'Improved key page loads by 35% with SSR/SSG, bundle optimization and caching.',
      'Reduced server load by 20% by redesigning data access; partnered with backend engineers on API design.']),
    ('Senior Full-Stack Developer | Revoxai', 'Mar 2021–May 2023',
     'AI-powered e-learning startup · Remote',
     ['Built React and Next.js frontends and Node.js, Express and MongoDB REST APIs with AI service integrations.',
      'Owned end-to-end delivery and identified and fixed vulnerabilities across web and mobile apps.']),
    ('Independent Software Developer', 'Feb 2018–Jan 2021',
     'Freelance and direct client engagements',
     ['Built client web and mobile applications using React, Node.js, Express and PostgreSQL.']),
]

class CV:
    def __init__(self, filename, title, compact=False):
        self.c = canvas.Canvas(str(OUT / filename), pagesize=A4, pageCompression=1, invariant=1)
        self.c.setTitle(title + ' | Shabir Khan')
        self.c.setAuthor('Shabir Khan')
        self.compact = compact
        self.size = 10.2 if compact else 10.9
        self.lead = 12.2 if compact else 13.4
        self.y = H - 36

    def text(self, s, x=M, size=None, bold=False, color=INK, url=None):
        size = size or self.size
        font = BOLD if bold else REG
        self.c.setFont(font, size)
        self.c.setFillColor(HexColor(color))
        self.c.drawString(x, self.y, s)
        if url:
            width = pdfmetrics.stringWidth(s, font, size)
            self.c.linkURL(url, (x, self.y-2, x+width, self.y+size), relative=0, thickness=0)

    def centered(self, s, size, bold=False, color=INK):
        font = BOLD if bold else REG
        self.text(s, (W-pdfmetrics.stringWidth(s, font, size))/2, size, bold, color)

    def paragraph(self, s, indent=0, bullet=False, size=None, lead=None, color=INK):
        size, lead = size or self.size, lead or self.lead
        offset = 11 if bullet else 0
        lines = simpleSplit(s, REG, size, W-2*M-indent-offset)
        for i, line in enumerate(lines):
            if bullet and not i:
                self.text('•', M+indent, size, color=color)
            self.text(line, M+indent+offset, size, color=color)
            self.y -= lead

    def section(self, title):
        self.y -= 7 if self.compact else 10
        self.text(title.upper(), size=10.1, bold=True)
        self.c.setStrokeColor(HexColor(LINE))
        self.c.setLineWidth(0.5)
        self.c.line(M, self.y-3, W-M, self.y-3)
        self.y -= 15

    def header(self, title, subtitle):
        self.centered('SHABIR KHAN', 22, True)
        self.y -= 20
        self.centered(title, 12.8, True)
        self.y -= 13
        self.centered(subtitle, 9.8, color=SECOND)
        self.y -= 13
        self.centered('Remote (UTC+5, Pakistan) · Open to full-time or contract · Relocation considered', 9.4, color=SECOND)
        self.y -= 13
        links = [('shabirkhan.dev@gmail.com', 'mailto:shabirkhan.dev@gmail.com'),
                 ('+92 316 9375043', 'tel:+923169375043'),
                 ('shabirkhan.rabtx.dev', SITE),
                 ('LinkedIn', 'https://linkedin.com/in/shabirkhan23'),
                 ('GitHub', GITHUB)]
        size = 9.3
        sep = '  ·  '
        width = sum(pdfmetrics.stringWidth(t, REG, size) for t, _ in links) + (len(links)-1)*pdfmetrics.stringWidth(sep, REG, size)
        x = (W-width)/2
        for i, (t, url) in enumerate(links):
            self.text(t, x, size, color=SECOND, url=url)
            x += pdfmetrics.stringWidth(t, REG, size)
            if i < len(links)-1:
                self.text(sep, x, size, color=SECOND)
                x += pdfmetrics.stringWidth(sep, REG, size)
        self.y -= 10

    def job(self, title, dates, context, bullets):
        date_width = pdfmetrics.stringWidth(dates, REG, self.size)
        assert pdfmetrics.stringWidth(title,BOLD,self.size) + date_width + 14 < W-2*M, title
        self.text(title, bold=True)
        self.text(dates, W-M-date_width, color=SECOND)
        self.y -= self.lead
        self.paragraph(context, color=SECOND)
        for b in bullets:
            self.paragraph(b, bullet=True)
        self.y -= 5 if self.compact else 7

    def skills(self, rows):
        for label, s in rows:
            self.paragraph(f'{label}: {s}')

    def project(self, name, detail, url, bullets):
        self.text(name, bold=True)
        self.y -= self.lead
        self.text(detail, color=SECOND, url=url)
        self.y -= self.lead
        for bullet in bullets:
            self.paragraph(bullet, bullet=True)
        self.y -= 4

    def link_line(self, title, url, desc):
        self.text(title, bold=True, url=url)
        self.y -= self.lead
        self.paragraph(desc, color=SECOND)
        self.y -= 3

    def finish_page(self, page=None):
        assert self.y >= 34, f'Content too low: {self.y:.1f}'
        if page:
            self.y = 22
            self.centered(f'Shabir Khan  |  {page}', 8.6, color=SECOND)
        self.c.showPage()
        self.y = H-38

    def save(self):
        self.c.save()

def frontend():
    cv = CV('shabir-khan-frontend-cv.pdf', 'Senior Frontend Engineer', compact=True)
    cv.header('Senior Frontend Engineer', 'React · Next.js · TypeScript · React Native · Design Systems')
    cv.section('Summary')
    cv.paragraph('Senior frontend engineer with 8+ years building production web and mobile applications. Led five frontend engineers at Nexora and helped make key pages of BullseyeEngagement 35% faster. Specializes in frontend architecture, design systems, performance and quality gates.')
    cv.section('Experience')
    for index, job in enumerate(JOBS):
        title, dates, context, bullets = job
        if index == 0:
            bullets = [
                'Led five frontend engineers and coordinated design and QA; owned Next.js App Router, React 19, TanStack Query, Zustand and Tailwind architecture.',
                'Moved to a modular monolith with shared components and unified design tokens, reducing duplicated code by over 50%.',
                'Introduced bundle-size, architecture and lint checks, CI tests and safe AI coding-agent workflows.',
            ]
        cv.job(title, dates, context, bullets)
    cv.section('Selected projects · RabtX founder & lead engineer, Jul 2025–Present')
    cv.project('Grid | Private AI workspace and software factory', 'Next.js · Capacitor · Bun · grid.rabtx.dev', 'https://grid.rabtx.dev',
               ['Rebuilt the responsive web and mobile experience: streaming agent chats, boards, documents, approvals and rich interactive UI.'])
    cv.project('Rahl | Private B2B SaaS for schools', 'Next.js · Expo · NestJS · PostgreSQL', SITE+'/projects/school-os',
               ['Designing accessible administration, teacher, parent and student experiences for school operations and learning.'])
    cv.section('Skills')
    cv.skills([
        ('Frontend', 'React, Next.js (App Router), TypeScript, React Native / Expo, SolidJS, TanStack Query, Zustand, Tailwind, Ant Design, shadcn/ui, design systems'),
        ('Performance and quality', 'SSR/SSG, code splitting, caching, Vitest, Biome, CI/CD, code review'),
        ('Backend and delivery', 'Node.js, NestJS, REST, WebSockets, PostgreSQL, MongoDB, Redis, Docker, AWS, Cloudflare, Sentry'),
        ('AI tooling', 'Codex, Claude Code, MCP, LLM integrations'),
    ])
    cv.section('Public work')
    cv.link_line('Open-source projects, engineering writing and interactive UI lab', SITE, 'Synone · Synapse · Starter · Studia · portfolio demos and technical essays')
    cv.finish_page()
    cv.save()

def fullstack():
    cv = CV('shabir-khan-cv.pdf', 'Senior Full-Stack Engineer')
    cv.header('Senior Full-Stack Engineer', 'TypeScript · React · Next.js · Node.js · PostgreSQL · AI Agents')
    cv.section('Summary')
    cv.paragraph('Senior full-stack engineer with 8+ years delivering SaaS platforms, web and mobile applications. Led five frontend engineers at Nexora; helped rebuild BullseyeEngagement, improving key page loads by 35%. Designs systems end to end, from interfaces and service architecture to data, security and delivery. Founder of RabtX, building Grid and Rahl (detailed on page two).')
    cv.section('Experience')
    for job in JOBS:
        cv.job(*job)
    cv.section('Technical skills')
    cv.skills([
        ('Languages', 'TypeScript, JavaScript, SQL, Rust'),
        ('Frontend', 'React, Next.js, React Native / Expo, TanStack Query, Tailwind, design systems'),
        ('Backend', 'Node.js, Bun, Hono, NestJS, Express, REST, WebSockets, microservices, Kafka, BullMQ'),
        ('Data', 'PostgreSQL, MongoDB, Redis, Prisma, Drizzle, pgvector'),
        ('Cloud and delivery', 'AWS, Cloudflare, Docker, CI/CD, GitHub Actions'),
        ('Observability and security', 'OpenTelemetry, Sentry, Grafana, Prometheus, OWASP, CodeQL'),
        ('AI', 'Coding agents (Claude Code, Codex), MCP, LLM APIs, RAG'),
    ])
    cv.finish_page('1 / 2')
    cv.text('SELECTED SYSTEMS & PRODUCTS', size=18, bold=True)
    cv.y -= 19
    cv.paragraph('RabtX · Founder & Lead Engineer · Jul 2025–Present', color=SECOND)
    cv.section('Flagship products')
    cv.project('Grid | AI-native workspace and software factory',
               'Private alpha · grid.rabtx.dev · Source available for evaluation on request', 'https://grid.rabtx.dev', [
        'Designed a model-agnostic workspace where people and AI teammates collaborate across project boards, chats, rooms, documents and pull request reviews.',
        'Built a multi-service architecture: Next.js and Capacitor clients, Hono API, Drizzle/PostgreSQL persistence and a Bun/TypeScript runner streaming agent activity over WebSockets.',
        'Implemented agent orchestration with scoped permissions and approvals, MCP connectors, skills, memory, artifact rendering, Git worktrees and scheduled automation.',
        'Users bring supported AI subscriptions rather than relying on a single provider. Owned schema, APIs, CI/CD, deployment and releases.',
        'Launched the original public beta in 18 days (documented in the engineering write-up); the current V2 is private.',
    ])
    cv.project('Rahl | Private B2B SaaS for schools',
               'In development · Closed source · Next.js, Expo, NestJS, PostgreSQL', SITE+'/projects/school-os', [
        'Building a connected platform for school operations, attendance, timetables, homework, assessments and student records.',
        'Designing role-specific web and mobile experiences for school leaders, teachers, parents and students, with clear access boundaries and human-reviewed AI assistance.',
        'Roadmap: live online courses, school supplies and learning resources, and student portfolios. These are planned capabilities.',
    ])
    cv.section('Open-source projects')
    cv.project('Synone | Offline-first personal OS', 'React Native / Expo · github.com/shabirkhan-dev/personal-os', GITHUB+'/personal-os', [
        'Offline-first routines and personal tracking, adaptive UI and tool-driven AI actions across life modules.'])
    cv.project('Synapse | Modular RAG platform', 'github.com/shabirkhan-dev/synapse', GITHUB+'/synapse', [
        'Ingestion, hybrid retrieval on pgvector, generation and evaluation with explicit package boundaries.'])
    cv.project('Starter | SaaS monorepo', 'github.com/shabirkhan-dev/starter', GITHUB+'/starter', [
        'Bun and Turborepo architecture for Next.js, Expo and NestJS with a shared UI layer and CI pipeline.'])
    cv.section('Engineering writing & lab')
    cv.link_line('Technical writing', SITE+'/writing', 'Systems architecture, AI-assisted engineering, offline synchronization and product development.')
    cv.link_line('Interactive lab', SITE+'/lab', 'WebGL and Canvas experiments, UI interactions and component prototypes.')
    cv.finish_page('2 / 2')
    cv.save()

frontend()
fullstack()
