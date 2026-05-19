# ChangeGuard

AI-powered Change Order Manager for South African construction contractors. Built to help SA contractors (R5M–R100M/year revenue) manage variation orders across 5–50 active projects.

## Features

- **AI Extraction**: Automatically extracts data from PDFs and emails using Claude AI
- **Duplicate Detection**: Identifies duplicate and near-duplicate claims
- **Pricing Benchmarking**: Flags overpriced line items against SA unit rates (ASAQS)
- **Exposure Dashboard**: Live ZAR totals and risk tracking
- **Contract Support**: JBCC, FIDIC, NEC3/4, and GCC contract awareness
- **PoPIA Compliant**: South African data protection compliance

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (Postgres + Row Level Security + Auth)
- **AI**: Anthropic Claude (claude-sonnet-4-20250514)
- **Storage**: Supabase Storage
- **Deploy**: Vercel

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account (free tier works)
- Anthropic API key

## Setup

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd changeguard
npm install
```

### 2. Environment Variables

Create a `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Anthropic
ANTHROPIC_API_KEY=your-anthropic-api-key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Run the migration in `supabase/migrations/001_initial_schema.sql`
3. Enable RLS policies (included in migration)
4. Create storage bucket named `change-orders` for PDF uploads

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Database Schema

The app uses the following tables:
- `organizations` - Contractor companies
- `profiles` - User profiles linked to organizations
- `projects` - Construction projects
- `change_orders` - Change orders with AI-extracted data
- `co_events` - Audit trail

## API Routes

- `POST /api/upload` - Upload and process PDF
- `POST /api/ai/extract` - AI extraction from text
- `POST /api/ai/duplicate-check` - Duplicate detection
- `POST /api/ai/price-flag` - Pricing benchmarking

## Deployment to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Required Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## SA Unit Rates

Benchmark rates are stored in `data/sa-unit-rates.json` based on ASAQS 2024-Q4 standards.

## PoPIA Compliance

- All data stored in Supabase South Africa region (af-south-1)
- Personal data redaction before AI processing
- Soft-delete with 5-year retention policy
- PAIA Manual available at `/paia`

## License

Proprietary - All rights reserved

## Support

For support, contact support@changeguard.co.za
