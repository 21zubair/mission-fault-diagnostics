# Add a paper

The library grows with every paper you read. Fill in what you know.

[view:addpaper]

## How it works

- **Open a request on GitHub.** The form opens there with your entries. After it is submitted by the owner of the repository, a robot looks up authors, journal and year from the DOI and adds the paper.
- **Or edit the file.** Open `data/papers.json` on GitHub, press the pencil, paste the entry, commit. The site updates in about a minute.
- **Or use the command line**: `python tools/add_paper.py 10.1016/j.ymssp.2026.114640 --topic evaluation`

## Please link, do not upload the publisher's PDF

Most journals do not allow the published PDF on a public site. Link the DOI, and add an open version if there is one, such as arXiv or a university repository. Your own accepted manuscript can often be shared after a waiting period; the journal's policy page tells you. PDFs for your private use can go into a folder named `private/`, which this repository ignores.
