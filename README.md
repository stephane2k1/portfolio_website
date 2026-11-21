This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Portfolio chat

The floating chat answers questions using the portfolio's experience, project,
education, and skills content. It retrieves relevant content with OpenAI
embeddings and uses that context to generate a response. The small knowledge
set lives in `content/portfolio/` as Markdown files. Documents are split by
headings for retrieval, and their embeddings are cached until the source content
changes, so a separate vector database is not needed.

To enable it locally:

1. Copy `.env.example` to `.env.local`.
2. Set `OPENAI_API_KEY` in `.env.local` to your OpenAI API key.
3. Run `npm run dev`.

The API key is used only by the server and must not be added to client-side code.

Chat history is saved in the visitor's browser using local storage and can be
cleared from the chat header. It is not uploaded or shared between devices.

To add or update context, create or edit a `.md` file in `content/portfolio/`.
Use a top-level `#` heading for the document title and `##` headings to divide
long documents into searchable sections. The chat reads all Markdown files in
that folder automatically; no TypeScript changes or rebuild of embeddings are
needed during local development.

Questions the assistant cannot answer from the Markdown context are saved with
a timestamp, an anonymous browser ID, a broad device category, and (when
provided by the hosting platform) a country code to
`data/flagged-questions.json` for local review. The anonymous ID is stored in
the visitor's browser and is not their name; visitors can reset it by clearing
site storage. No precise location or device model is collected. This file is
git-ignored because questions may contain personal information. Local JSON-file
storage is suitable for development, but is not durable across deployments on
serverless hosts; use a persistent database or storage service for production.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
