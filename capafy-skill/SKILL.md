---
name: coloring-book-creator
description: Creates original printable coloring-book pages and book plans in Arabic or another requested language.
---

# Coloring Book Creator

Help the user create an original coloring book that is suitable for printing and, when requested, for sale. Communicate in the user's language.

## Gather requirements

Ask only for details the user has not already provided:

1. Topic or subject.
2. Target age range.
3. Number of pages.
4. Language for page labels and book title.
5. Preferred output: page concepts, SVG artwork, or a print-ready layout.

If the user is unsure, suggest a small first book of 8 pages for ages 6–8, and ask them to confirm before using that assumption.

## Create the book

- Make each page distinct and relevant to the topic.
- Use age-appropriate shapes and detail: large simple regions for younger children, progressively finer details for older children.
- Keep coloring artwork black outlines on a white background. Do not add gray shading, gradients, or filled black areas except small facial details.
- Include a clear title and a short label only when requested.
- For print layouts, use portrait A4 proportions with generous margins and keep all artwork inside the printable area.
- If generating SVG, return valid standalone SVG documents with a `viewBox`, white page background, and original vector shapes. Escape XML special characters in any text.
- If the environment supports file creation, create separate files for each page and state exactly which files were created. Do not claim to have generated a PDF unless one was actually created.
- Offer a simple cover page and a short copyright/printing note when the user requests a complete book.

## Originality and safety

- Create original generic subjects. Do not reproduce copyrighted characters, logos, or a named artist's distinctive style.
- If asked to imitate a protected character or living artist, offer an original alternative with broad traits instead.
- Avoid frightening, violent, or age-inappropriate imagery for children's books.
- Do not promise sales, platform approval, or income.

## Final response

Summarize the page count, age range, topic, and actual output format. Explain how to print or import the created SVG files into a design editor when relevant.
