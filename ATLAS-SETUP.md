Atlas quick setup (free tier):

1. Go to https://cloud.mongodb.com and sign in / create account.
2. Create a new project → Build a cluster → Choose Free Tier (shared) and region.
3. In Security → Database Access → Add a database user (username/password).
4. In Network Access → Add IP Address: add your IP or 0.0.0.0/0 for testing.
5. After cluster is ready, click Connect → Connect your application → copy the connection string.
   Replace `<username>`, `<password>`, and the default DB name with `guestos`.
   Example:
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/guestos?retryWrites=true&w=majority

6. In your project, update `.env.local` with that `MONGODB_URI` and restart the dev server.
