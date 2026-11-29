---
title: Moving your games, saves and files to a new PC safely
description: Files go through Windows Backup and OneDrive, games re-download or copy over your home network, and saves are the part to check by hand. A simple order.
date: 2026-12-03
tags: new pc, windows, games, backup
---
Short answer: keep your old PC exactly as it is until the new one is set up and you have checked your saves. Back up your files with Windows Backup, let Steam and the other launchers bring your games back, and treat save games as the one thing to check by hand, because not every game keeps them in the cloud. The old PC is your safety net, so do not wipe it, sell it or hand it down until everything works on the new one.

## Three different things to move

Split the move into three parts, because each travels a different way:

| What | How it moves | What to watch |
|---|---|---|
| Files (documents, photos, videos) | Windows Backup to OneDrive, or a USB drive | OneDrive storage space |
| Games | Re-download from the launcher, or copy over your home network | Download size and time |
| Save games and settings | Steam Cloud and other launcher clouds, if the game uses them | Games that only save on the old PC |

Games are the easy part - they are tied to your account and can always be downloaded again. Files and saves are what can be lost.

## Files: Windows Backup and OneDrive

Microsoft's help page for its old PC-to-PC transfer now says the feature is no longer available and points to Windows Backup instead. From Microsoft's "Back up and restore with Windows Backup" page:

1. On the old PC, sign in with a personal Microsoft account (Settings, Accounts, Your info). Microsoft notes that work or school accounts will not work with the Windows Backup app.
2. Open the Windows Backup app (type "backup" in the Start menu) and turn on the folders you want: Desktop, Documents, Pictures, Videos and Music. These sync to OneDrive.
3. Choose which settings to back up: installed apps, accessibility, accounts, Wi-Fi networks and passwords, personalization, language, and other Windows settings. Then select Back up.
4. When you set up the new PC, sign in with the same Microsoft account. Windows sees the backup and offers to restore it.

Two catches. The free Microsoft account includes 5 GB of OneDrive storage, so for big photo and video folders, buy more space or copy them to a USB drive. And apps do not come back fully installed. Microsoft says their pins are restored, apps from the Microsoft Store reinstall when you select the pin, and for other apps you are sent to the web to download the installer.

## Games: download again, or copy over your network

Sign in to Steam, Epic, Battle.net or any other launcher on the new PC and your library is there, ready to install. The only cost is download time.

Steam can help here. Its "Local Network Game Transfers" page explains that a PC on the same home network can copy installed game files to another PC instead of downloading them from Steam's servers. The default setting is "Only my own devices", so it works between two PCs signed in to your own account. A few conditions from that page:

- Both PCs need Steam running, online and on the same home network.
- The old PC has to be idle - no downloads or games running - and the game has to be up to date on it.
- Steam says a modern PC can transfer around 100MB a second over a wired connection. So plug both PCs into the router with a cable if you can (see our [Wi-Fi or cable post](blog-wifi-or-cable-for-online-games.html)).

One important detail from the same page: this copies only the game files. Local save games and configuration files are not sent. Saves are a separate step.

## Saves: the part to check by hand

Steam's "Steam Cloud" help page says games can use Steam Cloud for settings, save games and stats, and that the store page shows a Steam Cloud logo when a game uses it. But it is up to each developer, and the page is direct about it: many games do not use Steam Cloud for saves. If you no longer have the old machine, those saves cannot be recovered, and Steam Support cannot restore lost saves.

So before you retire the old PC:

1. Play each game you care about on the old PC one last time, then quit it normally and let Steam finish syncing before you shut down.
2. On the new PC, launch the game and check that your progress is there.
3. If progress is missing, Steam suggests starting Steam on the old PC again to see if it syncs. If the game does not use the cloud at all, the game developer's help pages are the place to find where its saves live, so you can copy them over.
4. If Steam shows a cloud conflict window, the files changed in two places. Steam suggests usually picking the most recent version, after checking the dates against when you last played.

Other launchers handle cloud saves their own way, so check their help pages for the games that matter most.

## Where we fit in

Every new build from us comes with Windows 11, current drivers and no bloatware, and our [in-home setup](services.html) ($149 for Standard) includes setting up your Windows account and installing Steam, Epic, Battle.net or other launchers and signing them in with you. Your games and accounts stay yours - as our terms say, we do not keep your passwords. If you want us to work on your old PC as well, back up your files first - we take care with data but cannot be responsible for it.

Need room for a big library? The Mainstream and Performance builds ship with a 1TB SSD (solid state drive) and the Quiet Creator with 2TB; our [SSD buying guide](blog-ssd-buying-guide.html) covers sizes.

When you are ready for the new PC itself, the [current builds](builds.html) are a good place to start, or send us a [free quote request](quote.html).
