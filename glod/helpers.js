const visibleFeatured = posts => Array.isArray(posts) ? posts.filter(post => !post.isHidden && !post.isExcludedOnHomepage) : [];
module.exports = {
    glodIsColourBackground: mode => mode === 'glow' || mode === 'aurora',
    glodVisibleFeatured: visibleFeatured,
    glodHomepage: function (context, settings, previousPage) {
        if (!settings.latestArticleAsHero) return context;
        const posts = Array.isArray(context.posts) ? context.posts : [];
        const featured = visibleFeatured(context.featuredPosts);
        const candidates = posts.concat(featured).filter(post => !post.isHidden && !post.isExcludedOnHomepage);
        const latest = previousPage ? null : candidates.reduce((newest, post) =>
            !newest || Number(post.createdAt) > Number(newest.createdAt) ? post : newest, null);
        return Object.assign({}, context, {
            heroFromPost: latest,
            posts: latest ? posts.filter(post => String(post.id) !== String(latest.id)) : posts,
            featuredPosts: latest ? featured.filter(post => String(post.id) !== String(latest.id)) : featured
        });
    },
    glodNewspaper: (posts, homepage, largeLatest, previousPage) => {
        const stories = Array.isArray(posts) ? posts.slice() : [];
        const lead = homepage && largeLatest && !previousPage ? (stories.shift() || null) : null;
        const groups = [];
        for (const story of stories) {
            const tag = story.mainTag || null;
            const key = tag && tag.id != null ? String(tag.id) : null;
            const previous = groups[groups.length - 1];
            if (key !== null && previous && previous.key === key) {
                previous.posts.push(story);
            } else {
                groups.push({key, tag, posts: [story]});
            }
        }
        return {lead, groups};
    },
    glodHasHeroTitle: (heroPost, automatic, manualTitle) => Boolean(automatic ? heroPost : manualTitle),
    glodAllowLatestCard: (heroPost, largeLatest) => Boolean(!heroPost && largeLatest),
    glodHasSidebar: (related, previous, next, showRelated, showNavigation) => Boolean((showRelated && Array.isArray(related) && related.length) || (showNavigation && (previous || next))),
    glodHasFeatured: posts => visibleFeatured(posts).length > 0
};
