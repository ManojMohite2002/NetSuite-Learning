# Publishing a week

[Home](../README.md) · [Catalog](../catalog.json) · [Lesson template](../templates/weekly.md)

1. Create a permanent folder such as `lessons/036-example-topic`. Copy the template into it as `README.md` and replace the prompts. Put Word and PDF files beside it. Use relative image links and no confidential data.
2. Append an entry to the lessons array in the catalog. Use the next unused week number. The example below returns to analytics after a different track.

```json
{"week":36,"title":"Example topic","track":"analytics","folder":"lessons/036-example-topic"}
```

3. For a new subject, first add a key under tracks, for example `"integrations": ["Integrations", "Connect ERP to external systems.", "#8edfff"]`. Use lowercase letters, numbers and hyphens. Assign the new lesson to that key. Its page and banner will be generated automatically.
4. Stage new files with Git, then run `node scripts/guide.mjs` and `node scripts/guide.mjs --check` using Node 22 or later. Review and commit the generated files too. On the redesign branch, the maintenance workflow can also do this on push if Actions has write access.
5. Open the lesson, downloads and adjacent weeks on GitHub before sharing. Keep paths stable after publishing. Share links from the published branch only.

Edit lesson content outside the guide and trail comments. The catalog controls generated track pages, navigation, resource links and counts. Keep the legacy REAMDME.md files for published links. If you correct their original content, mirror the correction in the matching README.md.

The checker validates local Markdown paths, not external sites or heading anchors. A workflow run uses the pushed branch only. It does not deploy a website.
