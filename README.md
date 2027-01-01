# Girls Leading Tech Campus Leads Guide

A static, six-month handbook for student organisers. Serve the repository root. There is no build command, database, tracking script or dependency installation. For a local preview run `python3 -m http.server 8080` here and open http://localhost:8080/.

## Keep the guide current

The handbook, source list and change log live in **guide.js**. Edit the text between the opening and closing backticks for the handbook. Use one line per block. This is trusted site content and supports inline HTML. Never paste unreviewed markup, backticks or JavaScript interpolation into it. Keep student details and private reporting contacts out of this public repository.

| Pattern | Meaning |
| --- | --- |
| `@@topic-id\|Page title\|book\|Group label` | Start a topic. Omit the last field to continue the existing group. Use a symbol from paths in app.js. |
| `#section-id\|Section title` | Add a heading with a permanent link such as `#events/agenda`. |
| `[label](#topic-id/section-id)` | Link to another section in a paragraph. |
| `- List item` | Start or continue a list. |
| `\|Column A\|Column B` | The first row of each table is the header. Keep column counts consistent. |
| `>Message` | Add a copyable script. Use a literal `\n` for a line break inside it. |
| `!task-id\|Action` | Add a checkbox with a stable per-topic ID. |
| `@source-key\|Note` | Cite an entry in the sources object and explain how to apply it. |

Keep topic IDs, section IDs and task IDs stable. Existing leads may have shared links or saved progress in a browser. The first-week checklist retains its original storage keys. Progress is local to a browser and site origin. The guide does not receive submissions or sync personal information.

The activity filter uses the sessions map in **app.js**. Add new activity IDs there with minutes and a phone-friendly flag. The three-day thread is the asynchronous option. Check the activity count in the introduction and filter when adding or removing activities. The source index is generated automatically. Layout lives in **index.html** and **handbook.css**. The campus illustration lives in **art.js**.

## Review a change

1. Confirm claims against original sources. Label fictional examples and proposed GLT arrangements. Record revisions under Guide updates.
2. Check the sidebar, keyboard search with /, topic links and a copied section link. Open the link in a fresh tab. Try a narrow screen and the printable view.
3. Test the activity filters, copy buttons and a checkbox after reloading. Check that private information never appears in a template or public example.
4. Before announcing the cohort, confirm dates, size, eligibility, workload, recognition and reporting arrangements. Communicate private escalation routes separately during onboarding.
