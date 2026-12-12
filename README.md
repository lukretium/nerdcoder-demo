# What the Cloud?!

[Play AWS Meetup Roulette](https://lukretium.github.io/nerdcoder-demo/). Six fictional talks, one random pick. Open index.html locally or run `python3 -m http.server 8080`. Run `node --test` for the tests. No dependencies or credentials required.

## Live task 1. Find a talk

Add a visible search field above the talks. Implement and export `filterTalks(query)` in talks.js for Node and use the same function in the browser. Match substrings in the title or AWS service, ignoring case and surrounding whitespace. A blank query returns all talks in their original order. No match returns an empty list. Update as the user types. Surprise me must pick only visible talks. Add tests and run them.

## Live task 2. Five minutes left

Add a toggle labelled “5 min only”. Combine it with search and random selection. Clearing the toggle must preserve the query. Test both filters together.

GitHub Pages publishes the root of main. A local sync alone does not publish changes.
