#!/usr/bin/env node
const toasted = require('toasted-notifier');
const path = require('path');
const { parseArgs } = require('node:util');

const options = {
  title:         { type: 'string' },
  message:       { type: 'string' },
  icon:          { type: 'string' },
  sound:         { type: 'boolean' },
  wait:          { type: 'boolean' },
  timeout:       { type: 'string' },
  subtitle:      { type: 'string' },
  contentImage:  { type: 'string' },
  open:          { type: 'string' },
  closeLabel:    { type: 'string' },
  actions:       { type: 'string' },
  dropdownLabel: { type: 'string' },
  reply:         { type: 'boolean' },
  id:            { type: 'string' },
  appID:         { type: 'string' },
  install:       { type: 'string' },
  remove:        { type: 'string' },
  help:          { type: 'boolean', short: 'h' },
};

const { values } = parseArgs({ options, strict: false });

if (values.help || (!values.title && !values.message)) {
  console.log(`Usage: node index.js [options]

Options:
  --title <string>         Notification title
  --message <string>       Notification message
  --icon <path>            Path to icon image
  --sound                  Enable notification sound
  --wait                   Wait for user interaction
  --timeout <seconds>      Auto-close after N seconds
  --subtitle <string>      Subtitle (macOS)
  --contentImage <path>    Content image (macOS)
  --open <url>             URL to open on click (macOS)
  --closeLabel <string>    Close button label (macOS)
  --actions <string>       Comma-separated actions (macOS)
  --dropdownLabel <string> Dropdown label (macOS)
  --reply                  Enable reply (macOS)
  --id <string>            Notification ID (Windows)
  --appID <string>         Application ID (Windows)
  --install <string>       Install shortcut (Windows)
  --remove <string>        Remove notification by ID (Windows)
  -h, --help               Show this help message

Example:
  node index.js --title "Hello" --message "World" --icon "./icon.png" --sound --wait`);
  process.exit(values.help ? 0 : 1);
}

const notifyOptions = {};

if (values.title)         notifyOptions.title = values.title;
if (values.message)       notifyOptions.message = values.message;
if (values.icon)          notifyOptions.icon = path.resolve(values.icon);
if (values.sound)         notifyOptions.sound = true;
if (values.wait)          notifyOptions.wait = true;
if (values.timeout)       notifyOptions.timeout = Number(values.timeout);
if (values.subtitle)      notifyOptions.subtitle = values.subtitle;
if (values.contentImage)  notifyOptions.contentImage = path.resolve(values.contentImage);
if (values.open)          notifyOptions.open = values.open;
if (values.closeLabel)    notifyOptions.closeLabel = values.closeLabel;
if (values.actions)       notifyOptions.actions = values.actions;
if (values.dropdownLabel) notifyOptions.dropdownLabel = values.dropdownLabel;
if (values.reply)         notifyOptions.reply = true;
if (values.id)            notifyOptions.id = values.id;
if (values.appID)         notifyOptions.appID = values.appID;
if (values.install)       notifyOptions.install = values.install;
if (values.remove)        notifyOptions.remove = values.remove;

toasted.notify(notifyOptions, (error, response, metadata) => {
  if (error) {
    console.error('Notification error:', error);
    process.exit(1);
  }
  console.log('Response:', response);
  if (metadata) {
    console.log('Metadata:', JSON.stringify(metadata, null, 2));
  }
});

toasted.on('click', (obj, options, event) => {
  console.log('Notification clicked');
});

toasted.on('timeout', (obj, options) => {
  console.log('Notification timed out');
});
