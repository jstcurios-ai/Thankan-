# Thankan's Territory

This is a public-registration group chat website. Anyone can create an account with an email and password and join the same room.

## Firebase setup (free Spark plan)

1. Create a Firebase project.
2. In **Authentication → Sign-in method**, enable **Email/Password**.
3. In **Realtime Database**, create a database. Start in locked mode.
4. In Project settings → General → Your apps, create a Web app and copy its Firebase config into `index.html`, replacing all `PASTE_...` values.
5. In Authentication → Settings → Authorized domains, add your GitHub Pages hostname (for example `yourname.github.io`).
6. In Realtime Database → Rules, publish the rules below.

## Realtime Database rules

These rules allow any signed-in user to read and post in the shared room. Since public registration is enabled, anyone can make an account and join. This also means the room is open to spam; there is no moderation system in this starter.

```json
{
  "rules": {
    "rooms": {
      "thankans-territory": {
        "messages": {
          ".read": "auth != null",
          ".write": "auth != null",
          "$messageId": {
            ".validate": "newData.hasChildren(['uid', 'name', 'text', 'timestamp']) && newData.child('uid').val() === auth.uid && newData.child('name').isString() && newData.child('name').val().length > 0 && newData.child('name').val().length <= 24 && newData.child('text').isString() && newData.child('text').val().length > 0 && newData.child('text').val().length <= 1000 && newData.child('timestamp').isNumber()"
          }
        }
      }
    }
  }
}
```

Do not use public read/write rules without authentication. Do not put service-account keys or other private secrets in website code. Firebase web config is intended to be visible in a browser; database rules provide access control.

## Publish

Commit `index.html`, `manifest.json`, `sw.js`, and `README.md` to the root of the GitHub repository. Enable GitHub Pages from the `main` branch and root folder. After changing files, allow GitHub Pages a minute or two to redeploy, then refresh the site.
