---
    hiddenInHomeList: true
---

# OWL Privacy Policy

This policy covers OWL for Android and OWL for iPhone and iPad. OWL is made by Mark Powell ("I", "me"). Where the apps differ, this policy says so.

## In short

- OWL reads signs on your device. It does not upload your camera view, your photos or what it reads to me.
- OWL has no ads and no accounts, and I do not sell your information.
- The OWL keyboard does not record or send what you type.
- Translation on iPhone and iPad happens on your device, with Apple's translation.
- Translation on Android happens on your phone. Google's translation software sends Google diagnostic information about its use, but not the text that it translates.
- OWL does use the internet for some things. It asks my server for the key that unlocks its model, it downloads translation languages, it uses RevenueCat for purchases, and Memories can use your location, a map service and, on iPhone and iPad, iCloud.

## Camera and photos

**Camera.** OWL uses the camera to find and read fictional alphabets. The camera view is processed on your device.

**Photos you choose.** You can give OWL a picture with the system photo picker or by sharing it to OWL. OWL reads it on your device. OWL does not look through the rest of your library.

**Today's captures.** When you capture a scan, OWL stores the picture, including copies without the glyphs drawn on it, and what it read. These stay on your device and are not backed up. OWL's day ends at 4 AM. OWL removes the previous day's captures the next time it runs after that.

**Saving and sharing.** A picture leaves OWL only when you save or share it. Saved and shared pictures do not carry location data. When you share a whole day from Memories, OWL also shares text: the date, the trip and place names, your day story, and each scan's time, reading and note. Pictures from the free version carry an OWL watermark with a QR code that links to the OWL web page. On iPhone and iPad, OWL asks for permission to add pictures to your photo library.

**Copying.** OWL puts text on the clipboard only when you ask it to copy.

## Keyboard

OWL includes an optional keyboard that shows alien letters and types English. You turn it on in your device's settings. It does not record or send what you type. On iPhone and iPad, it does not ask for Full Access.

## Translation (iPhone and iPad)

OWL for iPhone and iPad can translate what it reads into another language. It uses Apple's translation software, which translates on your device. The text, your pictures and your scans are not sent to me to be translated. Before the first use of a language, OWL asks, and your device then downloads that language from Apple. You can set translation to Off in OWL's Settings. iOS and iPadOS manage the downloaded languages. [Apple's privacy policy](https://www.apple.com/legal/privacy/) applies to that download.

## Translation (Android)

OWL for Android can translate what it reads into another language. It uses Google's [ML Kit](https://developers.google.com/ml-kit) translation software, which translates on your phone. The text, your pictures and your scans are not sent to Google or to me to be translated.

The first time that you translate, OWL asks before it downloads a language from Google. If you choose another language later, OWL downloads it when it is needed. You can delete downloaded languages in OWL's Settings, and you can set translation to Off there.

The ML Kit software sends Google information for diagnostics and usage analytics: details of your device and Android version, the app's name and version, identifiers for the installation, performance figures, how the software is set up, the size of the text going in and coming out, events such as a language download, error codes, and the languages that you translate from and to. It also uses Google's Firebase services to get its own settings and to identify the installation. The information is encrypted in transit. Google says that ML Kit does not pass it to other companies. See Google's [ML Kit data disclosure](https://developers.google.com/ml-kit/android-data-disclosure), [Firebase data disclosure](https://firebase.google.com/docs/android/play-data-disclosure) and [privacy policy](https://policies.google.com/privacy).

## Memories

Memories keeps the scans that you choose to keep. It holds their pictures, what OWL read, the date and time, the place if you allowed location, your day names and notes, and photos that you add to a day. Adding to Memories needs OWL+.

If a photo that you add to a day says where it was taken, OWL keeps that location with it and asks the system's place-name service to name it. This comes from the photo itself, so it can happen even if you have not allowed OWL to use your location.

I cannot see your memories. They are not stored on my server.

- **Android:** memories are stored on your phone. They are not included in Google's cloud backup. On Android 12 and later, a phone-to-phone transfer to a new phone can copy them.
- **iPhone and iPad:** memories are stored on your device and, if iCloud is on, in your own private iCloud database so that they sync between your devices. [Apple's privacy policy](https://www.apple.com/legal/privacy/) applies to iCloud. If you choose items from Apple's Journaling Suggestions, OWL adds only the photos and places that you pick.

**Export and import (Android).** You can export your memories as a zip file to a place that you choose. The file includes your pictures, notes, times and places, with their coordinates. It is not encrypted. Anyone who has the file can see where you were, so take care where you keep it or send it.

## Location

OWL can record where a scan was made. This is optional, and OWL works without it.

- OWL asks before it uses your location. You can allow precise or approximate location. On iPhone and iPad, OWL records a scan's place only when the reading is accurate to within about 500 meters, so if Precise Location is off, it usually records none.
- OWL reads your location only while you use the app, when you capture a scan or keep a recent one. It never reads it in the background.
- To name the place, OWL sends the coordinates to the system's place-name service: Google on Android, Apple on iPhone and iPad.
- To title a trip with its cities, OWL sends the coordinates of some of its scans to the same service when the trip is shown.
- To show a day's map, the map service receives the area and the places shown: Google Maps on Android, Apple Maps on iPhone and iPad.
- On Android, if you tap the map of a place, OWL opens it in your maps app and gives that app the coordinates and place name.
- The coordinates and place name are stored with the scan on your device. They are also in your Android export files, and in your iCloud database on iPhone and iPad.

You can turn location off in your device's settings. That does not remove places that are already stored. To remove one, delete the scan or the item that has it.

## Google Maps

OWL for Android uses Google Maps features and content. Your use of them is subject to the [Google Maps/Google Earth Additional Terms of Service](https://maps.google.com/help/terms_maps/) and the [Google Privacy Policy](https://policies.google.com/privacy), which is part of this policy by reference.

The Google Maps software in the app sends Google information such as your IP address, device model, Android and software versions, crash reports and identifiers that Google describes as pseudonymous. Google uses it to run and improve its services.

## The model key and device checks

OWL's reading model is built into the app and locked with encryption. To unlock it, OWL asks my server for a key. It does this when you first use OWL and about once a month after that. The request contains no pictures, readings or location. The server first checks that the request comes from a genuine copy of OWL.

**Android.** OWL uses Google's Play Integrity API. Google creates a signed statement about the app and device: the app's name, version and signature, whether it was installed through Google Play, and whether the device passes Google's checks. OWL sends the statement to my server, and my server asks Google to open it. My server does not keep the statement. To limit abuse, it keeps a count of requests for each IP address for up to two days. See the [Play Integrity terms](https://developer.android.com/google/play/integrity/terms).

**iPhone and iPad.** OWL uses Apple's App Attest. OWL sends my server an attestation from your device. The server stores the public key from it, a counter and the date. They do not contain your name or Apple Account.

My server runs on Cloudflare, which processes your IP address to deliver the request. See [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

## Purchases

Apple or Google handles payment. I do not receive your card details.

OWL uses [RevenueCat](https://www.revenuecat.com/privacy) to handle OWL+ purchases. RevenueCat creates a random ID for your installation and receives your purchase history, with technical details such as your app version, device type and operating system. It can estimate your country from your IP address. OWL does not give RevenueCat your name, email address, pictures, readings or location. I use this information to unlock OWL+, to restore purchases and to see how sales are going.

Google Play's billing software can also send Google diagnostic information about purchases.

## Who receives information

I do not sell your information or share it for advertising. OWL has no analytics or tracking tools of my own. The services below receive the information described above:

| Service | Used for |
|---|---|
| Apple or Google | Payment, device checks, place names, maps, iCloud sync (Apple), translation languages, translation diagnostics (Google) |
| RevenueCat | Purchases |
| Cloudflare | Hosting my key server |

These services can process information in the United States and other countries. I may also disclose information if the law requires it.

## Security

OWL connects to my server and to RevenueCat with HTTPS. On your device, your OWL files are in storage that is private to the app. Files that you export, save or share are not protected by OWL.

## How long information is kept, and how to delete it

- **Today's captures:** removed as described above.
- **Memories:** until you delete them. Removing the app or clearing its data deletes the copy on that device. On iPhone and iPad, the iCloud copy stays until you delete the memories in OWL or delete OWL's data in your iCloud settings.
- **Files you exported, saved or shared:** until you delete them. I cannot delete copies that you gave to others.
- **Key server:** the Android request count for up to two days. The iPhone and iPad attestation records are kept until I delete them.
- **Translation:** on Android, downloaded languages stay on your device until you delete them or remove OWL, and Google keeps the diagnostic information under its own policy. On iPhone and iPad, downloaded languages belong to the system and can stay after you remove OWL.
- **Purchase records:** kept by RevenueCat, Apple and Google. Email me to ask me to delete your RevenueCat record. Include the order number from your receipt so that I can find it. Apple and Google keep their own records under their own policies.

Removing OWL does not cancel a subscription. Cancel it in Google Play or in your Apple Account settings.

## Delete your data

This section is how to ask for your data to be deleted from OWL (OWL: Other-Worldly Languages), made by Mark Powell. OWL has no accounts.

**On your device.** Delete scans, moments or days in Memories, or remove OWL or clear its data. Delete exported, saved and shared files where you put them. On iPhone and iPad, also delete the iCloud copy as described above.

**Purchase record (RevenueCat).**

1. Email [xeno@decodewithowl.com](mailto:xeno@decodewithowl.com?subject=OWL%20data%20deletion) with the subject "OWL data deletion".
2. Include the order number from your Google Play or Apple receipt, so that I can find your record.
3. I delete your RevenueCat record and reply to tell you.

The record is linked to a random ID, not to your name or email address, so without an order number I may not be able to find it.

**What is kept.** Google, Apple and RevenueCat may keep records that the law or their own policies require. The key server's Android request counts delete themselves within two days.

## Your rights

Depending on where you live, including the European Union, the United Kingdom and California, you can ask to see, correct or delete personal information about you, or object to how it is used. Email me. I may not be able to find records that are not linked to anything that identifies you. You can also complain to your local data protection authority.

## Children

OWL is not directed to children under 13, and I do not knowingly collect personal information from them. If you think a child has given me personal information, email me and I will delete it.

## Affiliation

OWL is an independent app. It is not affiliated with, endorsed by or sponsored by any entertainment franchise, studio or theme park. All alphabets in OWL are drawn with original fonts.

## Changes

I can change this policy. The new version appears on this page with a new date.

## Contact

Email [xeno@decodewithowl.com](mailto:xeno@decodewithowl.com).

---

- December 23, 2026: added translation on iPhone and iPad, the OWL keyboard, sharing a day, copying text, places from added photos and for trip titles, how to ask to delete your data, opening a place in a maps app, and the accuracy needed to record a place on iPhone and iPad.
- December 22, 2026: added translation on Android and the information that Google's translation software sends to Google.
- December 18, 2026: replaced the trademark notice in Affiliation with a general statement of independence.
- December 14, 2026: added a trademark notice to Affiliation.
- December 10, 2026: added OWL for Android, Memories, location, maps, device checks and purchase details.
- December 30, 2024: first published.
