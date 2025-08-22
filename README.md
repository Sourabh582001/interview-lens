# InterviewLens

A modern interview preparation platform that accepts audio/video recordings of interviews, analyzes them, and generates feedback for both interviewees and recruiters. Built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), and [Shadcn UI](https://ui.shadcn.com).

![InterviewLens](https://img.shields.io/badge/InterviewLens-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14.0.0-black)
![React](https://img.shields.io/badge/React-18.0.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-3178c6)

This project was bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- **Audio/Video Upload**: Upload interview recordings in various formats (webm, mp4, m4a)
- **Media Playback**: Built-in media player for reviewing interviews
- **AI Analysis**: Simulated AI analysis of interview content
- **Personalized Feedback**: Separate feedback for interviewees and recruiters
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS and Shadcn UI components

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Form Handling**: React Hook Form + Zod
- **State Management**: React Query
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/interview-lens.git
cd interview-lens
```

2. Install dependencies

```bash
npm install
# or
yarn install
```

3. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a custom font family.

## Project Structure

```
/src
  /app                  # Next.js App Router
    /api                # API routes
      /analyze          # Interview analysis endpoint
    /dashboard          # Dashboard page
    /upload             # Upload page
    /page.tsx           # Landing page
  /components           # React components
    /feedback           # Feedback display components
    /media-player       # Audio/video player component
    /ui                 # Shadcn UI components
    /upload             # File upload components
  /lib                  # Utility functions and shared code
    /api                # API client and hooks
    /validators.ts      # Zod schemas for validation
    /providers.tsx      # React Query provider
```

## API Integration

The application is designed to work with a REST API for interview analysis. Currently, it uses mock data for demonstration purposes. To integrate with a real API:

1. Update the API client in `src/lib/api/interview.ts`
2. Modify the API route in `src/app/api/analyze/route.ts`

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Deployment

The application can be deployed on Vercel or any other platform that supports Next.js:

```bash
npm run build
# or
yarn build
```

For more details, check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).
