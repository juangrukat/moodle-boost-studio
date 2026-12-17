/**
 * Structural Mustache template overrides for drastic LMS-inspired presets.
 * Because these are real Moodle 5+ Boost Mustache templates, they render live
 * in the Studio AND export directly into <slug>/templates/ in the plugin .zip.
 */

export const CANVAS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Canvas LMS-inspired Global Left Icon Rail layout
}}
<div id="page-wrapper" class="d-flex min-vh-100 canvas-shell">
    <!-- Canvas-style Global Left Icon Rail -->
    <aside class="canvas-global-rail d-flex flex-column align-items-center py-3 gap-2" aria-label="Global navigation">
        <a href="{{{ config.homeurl }}}" class="canvas-rail-logo mb-2 text-decoration-none fw-bold text-white" title="{{sitename}}">
            M
        </a>
        <a href="#account" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">{{userinitials}}</span>
            <span class="canvas-rail-label">Account</span>
        </a>
        {{#primarynavitems}}
            <a href="{{{url}}}" class="canvas-rail-item text-decoration-none {{#isactive}}active{{/isactive}}">
                <span class="canvas-rail-icon">▪</span>
                <span class="canvas-rail-label">{{{text}}}</span>
            </a>
        {{/primarynavitems}}
        <a href="#calendar" class="canvas-rail-item text-decoration-none mt-auto">
            <span class="canvas-rail-icon">◫</span>
            <span class="canvas-rail-label">Calendar</span>
        </a>
        <a href="#inbox" class="canvas-rail-item text-decoration-none">
            <span class="canvas-rail-icon">✉</span>
            <span class="canvas-rail-label">Inbox</span>
        </a>
    </aside>

    <!-- Main area to the right of Global Rail -->
    <div class="d-flex flex-column flex-grow-1 min-w-0">
        <!-- Slim Canvas top breadcrumb bar -->
        <header class="canvas-topbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center gap-2 small">
                <span class="fw-bold text-danger">☰</span>
                <span class="fw-semibold">{{pagetitle}}</span>
            </div>
            {{#showeditswitch}}
                <div class="form-check form-switch form-check-reverse mb-0 text-nowrap">
                    <input class="form-check-input" type="checkbox" role="switch" id="boost-edit-switch">
                    <label class="form-check-label small" for="boost-edit-switch">{{#str}} editmode, core {{/str}}</label>
                </div>
            {{/showeditswitch}}
        </header>

        <div id="page" class="drawers d-flex flex-grow-1">
            {{#hascourseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-3 d-none d-lg-block" aria-label="Course Navigation">
                    <div class="small text-body-secondary mb-2">Fall Term</div>
                    <nav class="nav flex-column gap-1">
                        {{#secondarynavitems}}
                            <a class="nav-link py-1 px-2 {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                        {{/secondarynavitems}}
                        <hr class="my-2">
                        {{#courseindexitems}}
                            <a class="nav-link py-1 px-2 small {{#active}}active{{/active}}" href="#section-{{id}}">{{title}}</a>
                        {{/courseindexitems}}
                    </nav>
                </aside>
            {{/hascourseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column min-w-0">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-3">
                    {{> core/full_header }}
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ maincontent }}}
                    </section>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>

            {{#hasblocks}}
                <aside id="theme_boost-drawers-blocks" class="drawer drawer-right border-start p-3 d-none d-xl-block" aria-label="To Do">
                    <div class="fw-bold small border-bottom pb-2 mb-3">To Do</div>
                    {{#blocks}}
                        <div class="pb-3 mb-3 border-bottom">
                            <div class="fw-semibold small">{{title}}</div>
                            <div class="small text-body-secondary">{{body}}</div>
                        </div>
                    {{/blocks}}
                </aside>
            {{/hasblocks}}
        </div>
    </div>
</div>
`,
};

export const LEARNDASH_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — LearnDash Focus Mode Shell (Progress Topbar + Syllabus Sidebar)
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100 learndash-focus-shell">
    <!-- LearnDash Focus Mode Top Progress Header -->
    <nav class="navbar fixed-top boost-navbar border-bottom px-3" aria-label="{{#str}} sitenavigation, core {{/str}}">
        <div class="container-fluid gap-3">
            <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2 mb-0">
                <span class="badge text-bg-primary rounded-2 px-2 py-1">LD</span>
                <span class="d-none d-md-inline">{{{ sitename }}}</span>
            </a>

            <div class="flex-grow-1 d-none d-md-flex align-items-center gap-3" style="max-width: 460px;">
                <div class="progress flex-grow-1" style="height: 8px;">
                    <div class="progress-bar" style="width: 72%;"></div>
                </div>
                <span class="small fw-semibold text-nowrap">72% Complete</span>
            </div>

            <div class="ms-auto d-flex align-items-center gap-2">
                <button type="button" class="btn btn-sm btn-success rounded-pill px-3">Mark Complete ✓</button>
                <span class="avatar rounded-circle text-bg-primary d-inline-flex align-items-center justify-content-center fw-semibold" style="width:32px;height:32px;font-size:0.8rem;">
                    {{userinitials}}
                </span>
            </div>
        </div>
    </nav>

    <div id="page" class="drawers d-flex flex-grow-1" style="padding-top: var(--boost-navbar-height, 60px);">
        <!-- Dedicated LearnDash Course Syllabus Sidebar (No right blocks sidebar) -->
        <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-0 d-none d-lg-flex flex-column" aria-label="Course Syllabus">
            <div class="p-3 border-bottom fw-bold small text-uppercase text-body-secondary">
                Course Content · 4 Modules
            </div>
            <nav class="nav flex-column p-2 gap-1">
                {{#courseindexitems}}
                    <a class="nav-link d-flex align-items-center gap-2 py-2 px-3 rounded {{#active}}active fw-semibold{{/active}}" href="#section-{{id}}">
                        <span class="badge rounded-circle {{#active}}text-bg-primary{{/active}}{{^active}}text-bg-success{{/active}}" style="width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:0.65rem;">✓</span>
                        <span class="small">{{title}}</span>
                    </a>
                {{/courseindexitems}}
            </nav>
            <div class="mt-auto p-3 border-top small text-body-secondary">
                <div class="fw-semibold mb-1">Quick Links</div>
                {{#primarynavitems}}
                    <a href="{{{url}}}" class="d-block text-decoration-none py-1">{{{text}}}</a>
                {{/primarynavitems}}
            </div>
        </aside>

        <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
            <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                {{> core/full_header }}
                <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                    {{{ maincontent }}}
                </section>
                <div class="d-flex justify-content-between align-items-center border-top pt-4 mt-4">
                    <a href="#prev-lesson" class="btn btn-outline-secondary">← Previous Lesson</a>
                    <a href="#next-lesson" class="btn btn-primary">Next Lesson →</a>
                </div>
            </div>
            <div class="mt-auto">
                {{> theme_boost/footer }}
            </div>
        </div>
    </div>
</div>
`,
};

export const SOFTR_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': `{{!
    @template theme_boost/navbar — Softr.io-inspired Centered Pill Navigation Bar
}}
<nav class="navbar fixed-top navbar-expand boost-navbar border-bottom" aria-label="{{#str}} sitenavigation, core {{/str}}">
    <div class="container px-3">
        <a href="{{{ config.homeurl }}}" class="navbar-brand d-flex align-items-center fw-bold gap-2">
            <span class="badge text-bg-primary rounded-3 px-2 py-1">S</span>
            <span>{{{ sitename }}}</span>
        </a>

        <div class="mx-auto d-none d-md-flex align-items-center gap-1 bg-body-tertiary border rounded-pill p-1">
            {{#primarynavitems}}
                <a class="nav-link rounded-pill px-3 py-1 small text-nowrap {{#isactive}}bg-white shadow-sm fw-semibold text-primary{{/isactive}}" href="{{{url}}}">
                    {{{text}}}
                </a>
            {{/primarynavitems}}
        </div>

        <div class="d-flex align-items-center gap-2">
            <a href="#catalog" class="btn btn-sm btn-primary rounded-pill px-3 d-none d-sm-inline-block">Explore</a>
            <span class="avatar rounded-circle text-bg-dark d-inline-flex align-items-center justify-content-center fw-semibold" style="width:32px;height:32px;font-size:0.78rem;">
                {{userinitials}}
            </span>
        </div>
    </div>
</nav>
`,
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Softr.io Full-Width Bento App Shell (No Side Drawers)
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <div class="container py-4" style="max-width: var(--boost-content-maxwidth, 1080px);">
            {{#hassecondarynav}}
                <div class="secondary-navigation mb-3">
                    <ul class="nav nav-tabs border-0">
                        {{#secondarynavitems}}
                            <li class="nav-item">
                                <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                            </li>
                        {{/secondarynavitems}}
                    </ul>
                </div>
            {{/hassecondarynav}}

            {{> core/full_header }}

            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                {{{ maincontent }}}
            </section>
        </div>
    </main>

    <div class="mt-auto">
        {{> theme_boost/footer }}
    </div>
</div>
`,
  'theme_boost/frontpage': `{{!
    @template theme_boost/frontpage — Softr.io Centered Search Hero + 3-Col Bento Grid
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <section class="frontpage-hero py-5 border-bottom text-center">
            <div class="container py-4" style="max-width: 760px;">
                <span class="badge rounded-pill text-bg-primary px-3 py-2 mb-3">Modern Learning Workspace</span>
                <h1 class="display-5 fw-bold mb-3">Everything your learners need in one clean portal</h1>
                <p class="lead text-body-secondary mb-4">
                    Search courses, track milestones, and collaborate in a distraction-free workspace powered by {{{ sitename }}}.
                </p>
                <div class="input-group input-group-lg shadow-sm mx-auto mb-3" style="max-width: 540px;">
                    <input type="search" class="form-control" placeholder="Search courses, tracks, or skills...">
                    <button class="btn btn-primary px-4" type="button">Search</button>
                </div>
            </div>
        </section>

        <section class="py-5">
            <div class="container" style="max-width: 1080px;">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2 class="h4 mb-0">Featured Tracks</h2>
                    <a href="#catalog" class="btn btn-sm btn-outline-primary rounded-pill">View all →</a>
                </div>
                <div class="row g-4">
                    {{#featuredcourses}}
                        <div class="col-md-4">
                            {{> core_course/coursecard }}
                        </div>
                    {{/featuredcourses}}
                </div>
            </div>
        </section>
    </main>

    {{> theme_boost/footer }}
</div>
`,
};

export const TALENTLMS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — TalentLMS Training Portal with KPI Stat Strip
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <div id="page" class="flex-grow-1 d-flex flex-column" style="padding-top: var(--boost-navbar-height, 64px);">
        <!-- TalentLMS-style Learner KPI Summary Strip -->
        <div class="border-bottom bg-body py-2 px-4">
            <div class="container-fluid d-flex flex-wrap align-items-center justify-content-between gap-3 small">
                <div class="d-flex flex-wrap gap-4">
                    <div><strong class="text-primary">4</strong> <span class="text-body-secondary">Courses in progress</span></div>
                    <div><strong class="text-success">12</strong> <span class="text-body-secondary">Completed</span></div>
                    <div><strong class="text-warning">1,450</strong> <span class="text-body-secondary">Points</span></div>
                    <div><strong>6</strong> <span class="text-body-secondary">Badges</span></div>
                </div>
                <div class="d-none d-md-block" style="width: 240px;">
                    <input type="search" class="form-control form-control-sm" placeholder="Quick search courses...">
                </div>
            </div>
        </div>

        <div class="drawers d-flex flex-grow-1">
            {{#hascourseindex}}
                <aside id="theme_boost-drawers-courseindex" class="drawer drawer-left border-end p-3 d-none d-lg-block">
                    <div class="small text-uppercase fw-bold text-body-secondary mb-2">Course Units</div>
                    <nav class="nav flex-column gap-1">
                        {{#courseindexitems}}
                            <a class="nav-link py-2 px-3 rounded {{#active}}active fw-semibold{{/active}}" href="#section-{{id}}">{{title}}</a>
                        {{/courseindexitems}}
                    </nav>
                </aside>
            {{/hascourseindex}}

            <div id="topofscroll" class="main-inner flex-grow-1 d-flex flex-column">
                <div class="boost-content-wrap mx-auto w-100 px-4 py-4">
                    {{#hassecondarynav}}
                        <div class="secondary-navigation mb-3">
                            <ul class="nav nav-tabs border-0">
                                {{#secondarynavitems}}
                                    <li class="nav-item">
                                        <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                                    </li>
                                {{/secondarynavitems}}
                            </ul>
                        </div>
                    {{/hassecondarynav}}

                    {{> core/full_header }}
                    <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                        {{{ maincontent }}}
                    </section>
                </div>
                <div class="mt-auto">
                    {{> theme_boost/footer }}
                </div>
            </div>
        </div>
    </div>
</div>
`,
};

export const LEARNING_LAB_TEMPLATES: Record<string, string> = {
  'theme_boost/frontpage': `{{!
    @template theme_boost/frontpage — The Learning Lab Editorial Magazine Hero + Gallery
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 68px);">
        <section class="frontpage-hero py-5">
            <div class="container py-5">
                <div class="row align-items-end g-5">
                    <div class="col-lg-8">
                        <div class="small text-uppercase mb-3" style="letter-spacing: 0.16em; opacity: 0.75;">
                            CREATIVE LEARNING EXPERIENCE · {{{ sitename }}}
                        </div>
                        <h1 class="display-4 fw-bold mb-4" style="line-height: 1.1;">
                            Crafted courses that feel like an editorial studio, not a spreadsheet.
                        </h1>
                        <div class="d-flex flex-wrap gap-3">
                            <a href="#catalog" class="btn btn-primary btn-lg px-4">Explore Curriculum</a>
                            <a href="#login" class="btn btn-outline-secondary btn-lg px-4">Member Sign In</a>
                        </div>
                    </div>
                    <div class="col-lg-4">
                        <div class="border-top pt-3 small" style="border-color: rgba(255,255,255,0.22) !important;">
                            <div class="fw-semibold mb-1">Curated Learning Paths</div>
                            <div style="opacity: 0.78;">Video masterclasses, peer critiques, and interactive design briefs.</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="catalog" class="py-5">
            <div class="container">
                <div class="d-flex justify-content-between align-items-baseline border-bottom pb-3 mb-4">
                    <h2 class="h3 mb-0">Featured Masterclasses</h2>
                    <a href="#all" class="small text-uppercase text-decoration-none fw-semibold" style="letter-spacing:0.08em;">View Catalog →</a>
                </div>
                <div class="row g-4">
                    {{#featuredcourses}}
                        <div class="col-md-4">
                            {{> core_course/coursecard }}
                        </div>
                    {{/featuredcourses}}
                </div>
            </div>
        </section>
    </main>

    {{> theme_boost/footer }}
</div>
`,
  'core_course/coursecard': `{{!
    @template core_course/coursecard — The Learning Lab Tall Magazine Editorial Card
}}
<div class="card dashboard-card h-100 overflow-hidden">
    <div class="p-4 text-white d-flex flex-column justify-content-between" style="min-height: 180px; background: {{{bannerbg}}};">
        <span class="small text-uppercase fw-semibold" style="letter-spacing: 0.12em; opacity: 0.9;">{{category}}</span>
        <h3 class="h5 mb-0 text-white">{{fullname}}</h3>
    </div>
    <div class="card-body d-flex flex-column p-4">
        <p class="small text-body-secondary mb-4 flex-grow-1">{{summary}}</p>
        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
            <span class="small fw-semibold">{{instructor}}</span>
            <a href="#course-{{id}}" class="text-decoration-none fw-semibold small">Enter →</a>
        </div>
    </div>
</div>
`,
};

export const TEACH_ON_MARS_TEMPLATES: Record<string, string> = {
  'theme_boost/drawers': `{{!
    @template theme_boost/drawers — Teach on Mars (LumApps) Micro-Learning Wall Shell
}}
<div id="page-wrapper" class="d-flex flex-column min-vh-100">
    {{> theme_boost/navbar }}

    <main id="page" class="flex-grow-1" style="padding-top: var(--boost-navbar-height, 64px);">
        <!-- Micro-Learning Capsule Strip -->
        <div class="border-bottom py-3 px-3" style="background: linear-gradient(90deg, rgba(217,56,41,0.08), rgba(79,70,229,0.08));">
            <div class="container" style="max-width: 920px;">
                <div class="small text-uppercase fw-bold text-body-secondary mb-2">Today's 5-Min Capsules</div>
                <div class="d-flex flex-wrap gap-2">
                    <span class="badge rounded-pill text-bg-primary px-3 py-2">⚡ Daily Quiz · 3 min</span>
                    <span class="badge rounded-pill text-bg-success px-3 py-2">🎯 Onboarding Sprint</span>
                    <span class="badge rounded-pill text-bg-info px-3 py-2">💬 Team Challenge</span>
                    <span class="badge rounded-pill text-bg-warning px-3 py-2">🏆 Leaderboard #4</span>
                </div>
            </div>
        </div>

        <!-- Focused Mobile-First Feed Container -->
        <div class="container py-4" style="max-width: 920px;">
            {{#hassecondarynav}}
                <div class="secondary-navigation mb-3">
                    <ul class="nav nav-tabs border-0">
                        {{#secondarynavitems}}
                            <li class="nav-item">
                                <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
                            </li>
                        {{/secondarynavitems}}
                    </ul>
                </div>
            {{/hassecondarynav}}

            {{> core/full_header }}

            <section id="region-main" aria-label="{{#str}} content, core {{/str}}">
                {{{ maincontent }}}
            </section>
        </div>
    </main>

    <div class="mt-auto">
        {{> theme_boost/footer }}
    </div>
</div>
`,
};
