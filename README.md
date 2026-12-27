# Imposter Who?

A party word game for 3–10 players. Everyone gets the same secret word except the imposter, who has to bluff. Give clues, discuss, and vote them out.

## Ways to play

| Mode | How it works | Devices |
|---|---|---|
| **Pass the phone** | One device passed around. Hold the card to see your role. | Phones and tablets |
| **Play online** | Everyone joins a room on their own device. | Phones, tablets, PC |

## How a round works

1. Each player secretly sees the word, or learns they are the imposter.
2. Take turns giving one clue without saying the word.
3. Discuss, then vote.
4. The reveal shows the imposter, the word and the votes.

**Winning**

- With one imposter, the civilians win only if the group picks the imposter. Otherwise the imposter wins.
- With two or more, voted-out players sit out. Civilians win by catching every imposter. Imposters win when they are no longer outnumbered after a vote, or if they survive 6 votes.
- A player needs at least 2 votes to be voted out.
- An imposter who works out the word can guess it once. A correct guess wins.
- Online, everyone on the winning side gets 1 point.

## Game options

| Option | What it does |
|---|---|
| Imposters | 1 to 4, always leaving at least 2 civilians |
| Chaos mode | A secret 1 or 2 imposters (4+ players) |
| Category hint | Imposters see the category |
| Word clue | Imposters get a vague hint |
| Troll mode | In about 3% of word rounds, everyone is the imposter |
| Describe a player | Some rounds, the secret is a player in the group |

## Online rooms

- Rooms are **private** or **public**, with a 5-character code. Invite by code, link or QR.
- Late joiners watch the current round and play in the next one.
- The host can remove, ban or unban players, and hand over the host role.
- **Approve new players:** the host decides who gets in.
- **Watch for leaving:** away for 20+ seconds during a round gets a warning, then a block that the host can lift. The host is never blocked.
- Players can ask for a new word, leave public notes (private rooms) and use an imposter chat if the host turns it on.
- If a connection drops, the game tries to reconnect and tells the others.

## Personal settings

Saved on each device: dark mode, accent and card colours, text size, animations, confetti, high contrast, volume, keep screen awake, discussion timer, name and picture.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, styles and code |
| `words.js` | Built-in words and imposter clues (80 categories, 1,021 words) |
| `version.json` | Latest version number, used for the update prompt |
| `manifest.json`, `icon-180.png`, `icon-512.png` | Home screen install and icons |

## Running it

There is no build step. Upload the files to any static host, such as GitHub Pages.

To try it on your computer:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

> **Note:** a local copy uses the live database, so test rooms are real rooms.

## Backend

Online play uses [Supabase](https://supabase.com).

- Data is in the `game` schema. Row level security is on with no policies, so tables can't be read directly.
- The app calls `SECURITY DEFINER` functions in the `public` schema, such as `create_room`, `join_room`, `get_state` and `act`.
- The server picks words and roles and decides results.
- Realtime sends a "something changed" signal, and the app also checks every second.
- The API URL and publishable key are near the "Online mode" comment in `index.html`. Never put a secret or service role key there.

The database changes are stored as migrations in the Supabase project, not in these files.

## Releasing an update

1. Change `VERSION` in `index.html`.
2. Put the same number in `version.json`.
3. Add an entry to the **What's New** list in `index.html`.
4. Upload the changed files together.

Open copies of the game then offer to update, after any round in progress.

Database changes go live as soon as they are applied, so keep them working with the previous app version.

## Adding words

Add each word to **both** places:

1. `words.js`, used by pass the phone:
   ```js
   IW_ADD("Category", {
     "Word": "A vague clue"
   });
   ```
2. The database, used by online play:
   ```sql
   insert into game.words (category, word, hint)
   values ('Category', 'Word', 'A vague clue');
   ```

Keep each word and clue unique. For a new category, also add its icon and theme in `index.html` (search for `MORE` and `THEMES`).
