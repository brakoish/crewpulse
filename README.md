# CrewPulse

An anonymous team pulse check SaaS application that helps teams gather weekly feedback on team morale, satisfaction, and overall health through simple 1-5 scale ratings and optional comments.

## Features

- **Anonymous Feedback**: Team members submit feedback using anonymous identifiers
- **Weekly Pulse Checks**: Automated weekly team health surveys
- **Team Management**: Create and manage multiple teams
- **Visual Analytics**: Chart visualization of team pulse trends over time
- **Stripe Integration**: Pro plan with unlimited team members
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **UI**: Tailwind CSS
- **Charts**: Recharts
- **Deployment**: Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd crewpulse
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/crewpulse"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-google-oauth-client-secret"
STRIPE_SECRET_KEY="your-stripe-secret-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. Set up the database:
```bash
npx prisma migrate deploy
npx prisma generate
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth.js authentication
│   │   ├── teams/         # Team management
│   │   ├── pulse/         # Pulse surveys and responses
│   │   └── stripe/        # Stripe payment integration
│   ├── dashboard/         # Protected dashboard pages
│   ├── login/             # Authentication pages
│   └── p/                 # Public pulse survey pages
├── lib/                   # Utility libraries
│   ├── auth.ts           # NextAuth.js configuration
│   ├── prisma.ts         # Prisma client
│   └── stripe.ts         # Stripe configuration
└── components/           # Reusable React components
```

## Database Schema

The application uses the following main models:

- **User**: Authentication and user management
- **Team**: Team organizations with plans and limits
- **Pulse**: Weekly survey periods with date ranges
- **Response**: Anonymous feedback submissions (1-5 scale + comments)

## API Routes

- `GET /api/teams` - List user's teams
- `POST /api/teams` - Create new team
- `GET /api/pulse?slug=<team-slug>` - Get active pulse for team (public)
- `POST /api/pulse` - Submit pulse response (public)
- `GET /api/pulse/results?teamId=<id>` - Get pulse analytics (protected)
- `POST /api/stripe/checkout` - Create Stripe checkout session
- `POST /api/stripe/webhook` - Handle Stripe webhooks

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

Make sure to set all the same environment variables as in development, but with production values:
- Use production database URL
- Set `NEXTAUTH_URL` to your domain
- Use production Stripe keys
- Set `NEXT_PUBLIC_APP_URL` to your domain

## Plans & Pricing

- **Free Plan**: Up to 5 team members
- **Pro Plan**: $9/month, unlimited team members, weekly digest emails

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is private and proprietary.