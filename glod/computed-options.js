// Override older saved renderer values when upgrading the theme.
module.exports = function () {
    return [
        { name: 'featuredPostsNumber', value: -1 },
        { name: 'includeFeaturedInPosts', value: false }
    ];
};
