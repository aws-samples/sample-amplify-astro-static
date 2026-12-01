# Deploy a static blog built with Astro to AWS Amplify

This sample is a developer blog template built with Astro 7 (static rendering). It deploys to AWS Amplify. It has a home page, a post list, three Markdown posts, an About page, a Projects page, an RSS feed, and a light and dark toggle. Astro builds every page at build time, so the site is static files with no server code.

Deploy this app with only the `aws amplifygen3` commands in this README.

This sample is for learning and demonstration. It isn't meant for production use as is.

## Deploy

Requirements: the latest AWS CLI v2 and AWS credentials.

### Deploy to preview

To deploy this app to a preview environment in AWS, run this command from the repo root:

```bash
aws amplifygen3 deploy
```

The first run creates the app from `amplify.jsonc`. AWS Amplify builds the blog for you, so you don't need to build it first.

After the deploy, open the URL on the `Visit:` line that the command prints. Run the command again to deploy each change to preview.

### Deploy to production

When the preview works, deploy to production:

```bash
aws amplifygen3 deploy -e production
```

Production keeps serving its current version until you run this command.

## Develop locally

Run the blog on your computer. You don't need an AWS account, and it costs nothing. You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

`npm run dev` starts the blog at `http://localhost:4321`.

To make the blog yours, edit `src/site.ts` (your name, bio, links, accent color and projects), and replace the starter posts in `src/content/posts/` with your own Markdown files. Each post needs `title`, `description` and `date`, and can have `tags`. Set `site` in `astro.config.mjs` to your real address.

## Roll back a deployment

AWS Amplify supports instant rollbacks. To roll back to the previous deployment, run:

```bash
aws amplifygen3 rollback --env production
```

To confirm the rollback, run `aws amplifygen3 deployment get --env production`. The `Deployment id` line shows the deployment that serves your site.

Nothing is rebuilt, so the rollback is instant.

For more detail, see [Promote a deployment](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-promote.html).

## Free tier

This app runs on the free Basic plan, which includes hosting. Amplify never bills you on Basic. The blog is static files, so it uses only the CDN requests and data transfer allowances, plus a little build time.

For plans and limits, see [AWS Amplify pricing](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html).

## Clean up

To delete the app and everything it created in AWS, run:

```bash
aws amplifygen3 app delete --app sample-amplify-astro-static
```

This deletes the app's preview and production environments. You can't undo it.

## Learn more

- [AWS Amplify](https://aws.amazon.com/amplify/)
- [AWS Amplify documentation](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

## Security

See [CONTRIBUTING](CONTRIBUTING.md#security-issue-notifications) for more information.

## License

This sample is licensed under the MIT-0 License. See the [LICENSE](LICENSE) file.
