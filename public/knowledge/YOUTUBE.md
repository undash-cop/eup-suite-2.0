# YouTube manual upload pack

Upload these files in YouTube Studio: https://studio.youtube.com

Each MP4 is 1280×720, H.264 video, AAC voiceover, and under 15 seconds. Phone verification is not required for this length.

## Settings for every video

- Visibility: Public
- Audience: No, it is not made for kids
- Category: Education
- Video language: English
- Caption certification: This content has never aired on television in the U.S.
- Allow embedding: On
- Publish to subscriptions feed: On
- License: Standard YouTube License
- Playlist: EUP Suite knowledge base
- Comments: On

## Shared description footer

Use this after the video-specific paragraph:

```
Watch the full knowledge base: https://eup.undash-cop.com/knowledge
Start using EUP Suite: https://eup.undash-cop.com

Short walkthrough with voiceover for an Indian Private Limited team.
```

## Shared tags

EUP Suite, company OS, Indian Private Limited, GST, small business, startup software

## Videos

Upload in this order. After each video is public, copy its id into `src/config/knowledge.ts` as `youtubeUrl: 'https://www.youtube.com/embed/VIDEO_ID'`.

| Order | File | Title | Description paragraph | Extra tags |
| --- | --- | --- | --- | --- |
| 1 | signup.mp4 | EUP Suite: Sign up and open the workspace | Start on the public site, review pricing, and sign in to the company workspace. | signup, onboarding |
| 2 | onboarding.mp4 | EUP Suite: Company onboarding | Save the legal name, GSTIN, state, and UPI, then add the first lead. | GSTIN, onboarding |
| 3 | home.mp4 | EUP Suite: Home for the day | See open tasks, leads, unpaid invoices, hours, and roles in one place. | dashboard |
| 4 | tasks.mp4 | EUP Suite: Tasks and due dates | Review the task list, due times, and the month calendar. | tasks |
| 5 | projects.mp4 | EUP Suite: Projects and the board | Open a project and see cards on the delivery board. | projects, kanban |
| 6 | timesheets.mp4 | EUP Suite: Timesheets | Check the India week and the hours logged against a project. | timesheets |
| 7 | leads.mp4 | EUP Suite: Leads and follow-up | Find a lead, read the timeline, and draft a WhatsApp follow-up. | leads, WhatsApp |
| 8 | deals.mp4 | EUP Suite: Deals pipeline | Move a deal through qualified, proposal, negotiation, won, and lost. | CRM, deals |
| 9 | forms.mp4 | EUP Suite: Forms and capture | See published forms, responses, and the public form link. | forms, leads |
| 10 | public-form.mp4 | EUP Suite: Public enquiry form | See the form a visitor fills in. A submission becomes a lead. | public form |
| 11 | schedule.mp4 | EUP Suite: Schedule a booking | Review booking pages and the booking inbox. | booking, calendar |
| 12 | marketing.mp4 | EUP Suite: Marketing lists | Open a list and the follow-up prompt for members. | marketing |
| 13 | blog.mp4 | EUP Suite: Blog and site links | Publish a short post and copy the public blog, pixel, or sitemap link. | blog, SEO |
| 14 | clients.mp4 | EUP Suite: Clients | Keep bill-to parties, GSTIN, and state ready for invoices. | clients, GSTIN |
| 15 | estimates.mp4 | EUP Suite: Estimates | Review GST estimates before they become tax invoices. | estimates, GST |
| 16 | invoices.mp4 | EUP Suite: GST invoices | Open an invoice, check tax, amount due, and payment status. | invoices, GST |
| 17 | ats.mp4 | EUP Suite: Hiring pipeline | Follow a candidate from applied through hired. | hiring, ATS |
| 18 | company.mp4 | EUP Suite: Company profile | Keep GSTIN, address, and contact details ready for invoices. | company settings |
| 19 | payments.mp4 | EUP Suite: Client payment collection | Save the company UPI ID and gateway keys used on GST invoices. | UPI, payments |
| 20 | billing.mp4 | EUP Suite: EUP billing | Review the plan, monthly or annual billing, and the GST total. | billing, subscription |
| 21 | users.mp4 | EUP Suite: Team seats | See owner and member seats, and invite up to the plan limit. | seats, users |
| 22 | settings.mp4 | EUP Suite: Company, billing, and WhatsApp | Check company GSTIN, billing, and the WhatsApp API token guide. | settings |
| 23 | whatsapp-setup.mp4 | EUP Suite: Create the WhatsApp API token | Follow the Cloud API steps, then save the phone number id and token. | WhatsApp Cloud API |

## After upload

Send back the 23 video links. The knowledge page can then play YouTube instead of the local files.
