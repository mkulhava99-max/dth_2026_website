# Assignment 3

## AI voice cloning emergency scams in Denmark

Digital fraud in Denmark has dramatically changed as cybercriminals started adapting AI to one of the worlds most digitalized payment environments. (nationalbanken.dk, 2024) Because platforms like MitID and Danske Netbank remain fairly resilient against direct hacking, perpetrators rely on social engineering to manipulate citizens into approving transactions themselves. The most acute manifestation of this trend is the AI voice cloning emergency scam, also known as “barn i nød” or “Hej mamma/pappa” crisis call. (fannews.dk, 2026)

### What is the scam?

The AI voice cloning emergency scam is a form of contact fraud that weaponizes trust and panic. Criminals clone the voice of a relative, such as a grandchild or student who is likely to live in a dorm, and call a parent/grandparent with a fabricated story of an urgent crisis. (nationalbanken.dk, 2024) 

In a typical scenario, a parent gets a call from an unknown or spoofed domestic number. When they answer, they can hear their child crying in distress. They claim they were involved in a severe traffic accident on their way to Aarhus, the phone broke, and they face immediate detention unless a 45 000 DKK settlement deposit is paid right away. A second actor impersonating a police officer takes over the line, confirming the emergency and pressing the parent to immediately send the money through bank transfer or authorize a pending MitID request. The victim, overwhelmed by fear, approves the transfer via MobilePay or Netbank to a mule account before verifying their child’s safety. (fannews.dk, 2026; mitid.dk)

### Who is involved?

This scam operates through an interconnected network of people, formal institutions, and digital technologies. Criminal operators collect short public audio clips of an unsuspecting relative from social media platforms like TikTok or Instagram. The scammers feed this audio into generative AI voice synthesis tools, and create a speech from written Danish scripts. (fannews.dk, 2026)

The scammers are organized cybercriminals, who are operating individually or within structured syndicates. They are often based abroad, and execute targeted campaigns. Other human actors involved are the victims and their family members, who function as the voice source. And the last person who might be involved is the “money mule”, who is recruited by scammers to receive fraudulent credit transfers to help obscure the money trail. (dkr.dk)

By formal institutions are meant Danish banks and Danish national bank, as financial institutions responsible for payment systems, fraud monitoring algorithms, and transaction clearing. MitID is also counted as a governance body setting security protocols and user authentication standards. Then law enforcement and national crime authorities, such as the police, are the investigative agencies handling fraud complaints and tracing the criminal flows. 

The technical systems involved are the already mentioned social media like TikTok, Instagram, or Facebook. Then we have AI voice cloning software, and another digital technology being used is caller ID spoofing. The scammers use it to alter caller ID information, making international calls appear as domestic Danish phone numbers. (fannnews.dk, 2026)

### What does AI change?

Generative artificial intelligence fundamentally changes the economics and execution of emergency fraud. Historically, the scammers used generic voice impressions or bad phone connections to pretend to be a distant relative. Today, the audio models require as little as three seconds of clear speech to clone a voice and add some kind of emotion to it. (dkr.dk) Additionally, AI eliminates historical language barriers in smaller language group like Denmark. Even foreign scammers can generate grammatically flawless Danish text using AI and render it into natural spoken Danish with realistic accents. The victim’s emotional stress also bypasses logical scepticism so they approve the payment without thinking about it too much. (dkr.dk) As Denmark’s national bank points out in its digital fraud reports, technical safeguards like strong customer authentication and two-factor authentication (MitID) have made direct technical bank hacking nearly impossible. Over 81 % of the total credit transfer fraud value in Denmark occurs because victims are manipulated into executing and approving the transactions themselves. AI cloning does not hack the bank’s encryption. It hacks the human user who holds the key to the bank. (nationalbanken.dk, 2024) The stolen money from successful scam can be later reinvested into purchasing more advanced AI voice tools and automated scraping infrastructure, which increases the success rate and scale of the future attacks.

### What can we do?

To stop AI voice cloning scams, Denmark could implement a mandatory telecom level cryptographic call authentication protocol. Like this, the carrier networks could validate incoming calls with an encrypted digital signature certifying the caller’s true origin, and automatically flag unverified calls. (fannnews.dk, 2026)

The downside is though, that it would also create severe privacy degradation, exclusion of older hardware, and possibly dangerous failures during genuine emergencies. Real time verification requires telecom providers to perform deep inspection across domestic communications, which disrupts citizen privacy. 

## References

- [https://www.nationalbanken.dk/en/news-and-knowledge/publications-and-speeches/analysis/2024/digital-payment-fraud-in-denmark](https://www.nationalbanken.dk/en/news-and-knowledge/publications-and-speeches/analysis/2024/digital-payment-fraud-in-denmark)

- [https://www.fannews.dk/naar-mor-ringer-med-en-fremmed-stemme-saadan-sikrer-du-din-familie-mod-voice-cloning/](https://www.fannews.dk/naar-mor-ringer-med-en-fremmed-stemme-saadan-sikrer-du-din-familie-mod-voice-cloning/)

- [https://www.mitid.dk/en-gb/security/phishing/scam-calls/?language=en-gb](https://www.mitid.dk/en-gb/security/phishing/scam-calls/?language=en-gb)

- [https://dkr.dk/viden/digital-kriminalitet/digital-svindel](https://dkr.dk/viden/digital-kriminalitet/digital-svindel)
