# Portfolio sections plan

Goal: every section and feature of the reference portfolio (thatdevguy.in), in this site's design, with Sayan's own content.
Rules: no copied text or images, no invented facts, rates, testimonials or metrics. One commit and push per step.

Sources: this repo, GitHub (me-sayanghosh), Product Hunt (@sayan_ghosh30), Peerlist (sayanghosh1887), the previous portfolio.

## A. Data
1. Add this plan
2. Shared site profile (name, role, location, status)
3. Product Hunt social link and icon
4. Peerlist social link and icon
5. Skills data grouped by area
6. A short description for each skill group
7. Achievements data
8. Home achievements read from the data
9. Hire page reads skills and wins from the data
10. Dated milestones data
11. Experience categories (work, internship, community)
12. Brrrdock banner artwork
13. Add Brrrdock to projects
14. MultiGravity banner artwork
15. Add MultiGravity to projects
16. Correct the Veritas AI links
17. Featured project list
## B. Home
18. Status line under the hero
19. Connect button beside the resume button
20. Name, location and email lines
21. Home shows the three featured projects
22. GitHub repository helper
23. Open source section
24. Put open source on the home page
25. Home shows three roles
26. Home shows the three latest posts
27. Connect pills on the home page
28. /card terminal route
29. "This isn't all" section
30. Put it on the home page
31. Spotify now-playing helper
32. Now-playing API route
33. Now-playing widget (hidden until configured)
34. Put the widget in the hero and document the variables
## C. Shell
35. Side social rail
36. Show the rail on every page
37. Footer "Explore" links
38. Footer "More" links
39. Footer "Built with" line and previous portfolio
40. Footer social icons
41. Support link (hidden until a payment link exists)
42. Not-found page
43. Shared page header
## D. Skills
44. Skills page
45. Counts per skill group and jump links
46. Skills in the sitemap
47. Skills structured data
## E. About
48. "Now" section
49. Contribution statistics helper
50. "Numbers" section
51. "Toolbox" section
52. "Wins and path" section
53. Off-screen photos
54. "Keep reading" links
## F. Experience
55. Filter tabs with counts
56. Summary line
## G. Blog
57. Tag filters
58. Latest badge
59. Heading anchors
60. TL;DR box
61. "In this article" list
62. Subscribe box component
63. Subscribe box on posts
64. "Read next" by shared tags
65. Older and newer post links
## H. Projects
66. "Latest build" badge
67. Next project link
## I. New pages
68. Publications page
69. Publications in the sitemap
70. Speaking and community page
71. Speaking in the sitemap
72. Media kit: quick facts and biographies
73. Media kit: assets and social profiles
74. Media in the sitemap
75. "Who is Sayan" page
76. "Who is Sayan" in the sitemap
77. Yearly recap data
78. Yearly recap index
79. Yearly recap year pages
80. Recaps in the sitemap
81. Retrospective page
82. Retrospective in the sitemap
## J. Guestbook
83. "Connect with me" form (opens your mail app)
84. Put the form on the guestbook page
## K. Machine readable
85. knowledge.json
86. ai.txt
87. llms.txt
88. llms-full.txt
89. Discovery links in robots and page head
## L. Quality
90. Hire page links to the new pages
91. Home hero links to "Who is Sayan"
92. About links to skills and media
93. Offline cache version
94. README
95. Full build and browser check, fixes
96. Record what is waiting on Sayan

## Needs from Sayan
Shown only once provided: payment link (Support me), Spotify keys (now playing), typing speed.
Not added: talks given, testimonials, press coverage and availability details, because no source states them.

## Status (20 December 2026)

Steps 1-96 are done. Type check and production build pass on the final commit; 100 local addresses were crawled with no broken links.

Notes on history: commits for steps 6-15 did not type-check on their own, and steps 3, 4 and 16 first landed as later commits. Everything from "fix: type the skill summaries" onward checks cleanly.

Waiting on Sayan:
- Payment link for "Support me" (`supportUrl` in `src/lib/profile.ts`)
- Spotify keys for "now playing" (`.env.example`)
- Typing speed, talks given, press coverage, testimonials
- Confirm: Brrrdock is written in Swift
- Confirm: JISTECH 2025 was a win (the previous portfolio says second place)
- The home page still says "Final-year CS student" and About still asks for an intern role
- Left out until confirmed: NexFellow fellowship, UI/UX award, Monipur School Science Club role
