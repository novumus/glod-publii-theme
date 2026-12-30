const assert = require('node:assert/strict');
const helpers = require('../glod/helpers.js');
const story = (id, tag) => ({id, mainTag: tag == null ? false : {id: tag}});
const input = [
    story(1, 1), story(2, 1), story(3, 1),
    story(4, 2), story(5, 1), story(6, null), story(7, null)
];
const result = helpers.glodNewspaper(input, true, true, false);
assert.equal(result.lead.id, 1);
assert.deepEqual(result.groups.map(group => group.posts.map(post => post.id)),
    [[2, 3], [4], [5], [6], [7]]);
assert.equal(input.length, 7);
const archive = helpers.glodNewspaper(input, false, true, false);
assert.equal(archive.lead, null);
assert.deepEqual(archive.groups[0].posts.map(post => post.id), [1, 2, 3]);
assert.equal(helpers.glodNewspaper(input, true, true, 1).lead, null);
assert.deepEqual(helpers.glodNewspaper([], true, true, false), {lead: null, groups: []});
console.log('PASS: main-tag grouping, chronology, standalone lead, archives, pagination and untagged articles.');
