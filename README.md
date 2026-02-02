# claude-notifier

Simple CLI tool for desktop notifications, built on [toasted-notifier](https://www.npmjs.com/package/toasted-notifier). Designed for use with Claude Code when it needs the user's attention.

## Install

```bash
npm install -g claude-notifier
```

## Usage

As a CLI command:

```bash
claude-notifier --title "Hello" --message "World" --sound
```

Or via npm script:

```bash
npm run notify -- --title "Hello" --message "World"
```

## Options

| Option | Type | Description |
|---|---|---|
| `--title` | string | Notification title |
| `--message` | string | Notification message |
| `--icon` | path | Path to icon image |
| `--sound` | boolean | Enable notification sound |
| `--wait` | boolean | Wait for user interaction |
| `--timeout` | seconds | Auto-close after N seconds |
| `--subtitle` | string | Subtitle (macOS) |
| `--contentImage` | path | Content image (macOS) |
| `--open` | url | URL to open on click (macOS) |
| `--closeLabel` | string | Close button label (macOS) |
| `--actions` | string | Comma-separated actions (macOS) |
| `--dropdownLabel` | string | Dropdown label (macOS) |
| `--reply` | boolean | Enable reply (macOS) |
| `--id` | string | Notification ID (Windows) |
| `--appID` | string | Application ID (Windows) |
| `--install` | string | Install shortcut (Windows) |
| `--remove` | string | Remove notification by ID (Windows) |
| `-h, --help` | | Show help message |

## Example

```bash
claude-notifier --title "Task Complete" --message "Build finished successfully" --icon "./icon.png" --sound --wait
```

## License

MIT
